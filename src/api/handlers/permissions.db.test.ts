import { beforeEach, describe, expect, it, vi } from 'vitest';

/** What the GraphQL API grants a delegate and a chair, against the real schema and handlers. */
vi.mock('#api/db/db', async () =>
	(await import('#api/services/link/testing/pgliteDb')).pgliteDbForRumble()
);
// neither `dev` nor `building`: registering the handlers would write the generated client
vi.mock('$app/env', () => ({ browser: false, building: false, dev: false }));
vi.mock('$app/env/private', () => ({
	ADMIN_DOMAIN_WHITELIST: '',
	ADMIN_EMAIL_WHITELIST: '',
	AI_PROVIDERS: undefined,
	GITHUB_TOKEN: undefined,
	LINK_REMOTE_RESOURCE: undefined,
	LINK_REMOTE_URL: undefined,
	LINK_RESOURCE: undefined,
	OIDC_KIOSK_CLIENT_IDS: 'chase-kiosk',
	OIDC_M2M_CLIENT_ID: undefined,
	OIDC_M2M_CLIENT_SECRET: undefined,
	OIDC_ROLE_CLAIM: 'roles',
	OTEL_ENDPOINT_URL: undefined,
	OTEL_SERVICE_NAME: 'test',
	OTEL_SERVICE_VERSION: undefined,
	REDIS_URL: undefined,
	SIGNED_CODE_SECRET: undefined
}));
vi.mock('$app/env/public', () => ({ PUBLIC_OIDC_AUTHORITY: 'https://idp.example' }));
// discovers the identity provider on import
vi.mock('#api/services/OIDC', () => ({ OIDC: {} }));

const { eq } = await import('drizzle-orm');
const { db, schema } = await import('#api/db/db');
await import('./register');
const { r } = await import('#api/rumble');

const jsonPost = (query: string) =>
	new Request('http://localhost/api/graphql', {
		method: 'POST',
		headers: { 'content-type': 'application/json' },
		body: JSON.stringify({ query })
	});

/** Runs a document as one of the people below, signed in by their user id; `null` is nobody. */
async function run(
	person: string | null,
	query: string,
	request = jsonPost,
	display?: { id: string; secretHash: string }
) {
	const oidc = person ? { user: { sub: person, email: `${person}@example.org` } } : undefined;
	const kiosk = display && { isKioskSession: true, kioskDisplay: display };
	const response = await r.handle(request(query), { locals: { oidc, ...kiosk } } as never);
	return (await response.json()) as {
		data?: Record<string, unknown> | null;
		errors?: { message: string }[];
	};
}

beforeEach(async () => {
	await db.delete(schema.conference);
	await db.delete(schema.user);
	await db.insert(schema.conference).values([
		{ id: 'mun', title: 'MUN', endDate: new Date('2027-01-10') },
		{ id: 'other', title: 'Other', endDate: new Date('2027-01-10') }
	]);
	await db.insert(schema.committee).values([
		{ id: 'ga', conferenceId: 'mun', name: 'General Assembly', abbreviation: 'GA' },
		{ id: 'sc', conferenceId: 'mun', name: 'Security Council', abbreviation: 'SC' }
	]);
	await db.insert(schema.representation).values([
		{ id: 'deu', conferenceId: 'mun', type: 'DELEGATION', alpha3Code: 'deu' },
		{ id: 'fra', conferenceId: 'mun', type: 'DELEGATION', alpha3Code: 'fra' }
	]);
	await db.insert(schema.committeeMember).values([
		{ id: 'ga-deu', committeeId: 'ga', representationId: 'deu' },
		{ id: 'ga-fra', committeeId: 'ga', representationId: 'fra' },
		{ id: 'sc-fra', committeeId: 'sc', representationId: 'fra' }
	]);
	const people = [
		{ id: 'anna', conferenceUserType: 'DELEGATE', committeeMemberId: 'ga-deu' },
		{ id: 'claire', conferenceUserType: 'DELEGATE', committeeMemberId: 'ga-fra' },
		{ id: 'chair', conferenceUserType: 'TEAM' },
		{ id: 'outsider', conferenceUserType: 'TEAM', conferenceId: 'other' }
	] as const;
	const emailOf = (id: string) => `${id}@example.org`;
	await db.insert(schema.user).values(
		people.map(({ id }) => ({
			id,
			email: emailOf(id),
			givenName: id,
			familyName: 'Doe',
			preferredUsername: id
		}))
	);
	await db
		.insert(schema.conferenceUser)
		.values(
			people.map((person) => ({ conferenceId: 'mun', userEmail: emailOf(person.id), ...person }))
		);
});

describe('setVoteForMember', () => {
	beforeEach(async () => {
		await db.insert(schema.votingSession).values({
			id: 'vote',
			committeeId: 'ga',
			mode: 'ROLL_CALL',
			majority: 'SIMPLE',
			majorityAmount: 2,
			withAbstentions: true
		});
		await db.update(schema.committee).set({ activeVotingSessionId: 'vote' });
	});

	const vote = (person: string, seat: string) =>
		run(
			person,
			`mutation { setVoteForMember(sessionId: "vote", committeeMemberId: "${seat}", vote: PRO) { committeeMemberId vote } }`
		);

	it('records a vote called by the chair', async () => {
		expect(await vote('chair', 'ga-fra')).toEqual({
			data: { setVoteForMember: { committeeMemberId: 'ga-fra', vote: 'PRO' } }
		});
	});

	it.each([
		['a delegate for another delegation', 'anna', 'ga-fra'],
		['a delegate for their own', 'anna', 'ga-deu'],
		['the team of another conference', 'outsider', 'ga-fra'],
		['the chair for a seat of another committee', 'chair', 'sc-fra']
	])('refuses %s', async (_case, person, seat) => {
		expect((await vote(person, seat)).errors).toMatchObject([
			{ extensions: { code: 'NOT_FOUND' } }
		]);
		expect(await db.query.votingVote.findMany()).toEqual([]);
	});
});

describe('the author of a comment', () => {
	beforeEach(async () => {
		await db.insert(schema.agendaItem).values({ id: 'item', committeeId: 'ga', title: 'Peace' });
		await db.insert(schema.resolutionPaper).values({
			id: 'paper',
			committeeId: 'ga',
			agendaItemId: 'item',
			creatorCommitteeMemberId: 'ga-deu'
		});
		await db.insert(schema.resolutionComment).values(
			['anna', 'claire'].map((author) => ({
				id: `by-${author}`,
				paperId: 'paper',
				authorConferenceUserId: author,
				content: 'Agreed',
				visibility: 'PUBLIC' as const
			}))
		);
	});

	const emails = (person: string) =>
		run(person, '{ resolutionComments(orderBy: { id: asc }) { id author { id userEmail } } }');
	const comments = (anna: string | null, claire: string | null) => ({
		data: {
			resolutionComments: [
				{ id: 'by-anna', author: { id: 'anna', userEmail: anna } },
				{ id: 'by-claire', author: { id: 'claire', userEmail: claire } }
			]
		}
	});

	it('keeps other people’s address from a delegate without failing the comments', async () => {
		expect(await emails('anna')).toEqual(comments('anna@example.org', null));
	});

	it('shows the team every address', async () => {
		expect(await emails('chair')).toEqual(comments('anna@example.org', 'claire@example.org'));
	});
});

describe('how a request reaches the API', () => {
	const rename = 'mutation { updateCommittee(id: "ga", stateOfDebate: "changed") { id } }';
	const stateOfDebate = async () =>
		(await db.query.committee.findFirst({ where: { id: 'ga' } }))?.stateOfDebate;

	// the session cookie is SameSite=Lax: a link on another site sends it along with a GET
	it('runs no mutation sent as a GET', async () => {
		const asGet = (query: string) =>
			new Request(`http://localhost/api/graphql?query=${encodeURIComponent(query)}`);
		expect((await run('chair', rename, asGet)).errors).toHaveLength(1);
		expect(await stateOfDebate()).toBeNull();
	});

	// a form on another site posts these without a preflight
	it.each(['text/plain', 'application/x-www-form-urlencoded', 'multipart/form-data'])(
		'runs no mutation posted as %s',
		async (contentType) => {
			const asForm = (query: string) =>
				new Request('http://localhost/api/graphql', {
					method: 'POST',
					headers: { 'content-type': contentType },
					body: JSON.stringify({ query })
				});
			expect((await run('chair', rename, asForm)).errors).toHaveLength(1);
			expect(await stateOfDebate()).toBeNull();
		}
	);

	it('tells nobody its schema', async () => {
		expect((await run('anna', '{ __schema { queryType { name } } }')).data).toBeNull();
	});

	it.each(['conferences', 'committees', 'users', 'conferenceUsers', 'resolutionPapers'])(
		'shows %s to nobody without a session',
		async (table) => {
			const { data, errors } = await run(null, `{ ${table} { id } }`);
			expect(data).toBeNull();
			expect(errors).toMatchObject([{ message: 'Must be logged in' }]);
		}
	);
});

describe('a working paper', () => {
	beforeEach(async () => {
		await db.insert(schema.agendaItem).values({ id: 'item', committeeId: 'ga', title: 'Peace' });
		await db.insert(schema.resolutionPaper).values({
			id: 'paper',
			committeeId: 'ga',
			agendaItemId: 'item',
			creatorCommitteeMemberId: 'ga-deu'
		});
		await db.insert(schema.paperEditor).values({ paperId: 'paper', conferenceUserId: 'anna' });
	});

	const papers = (person: string) => run(person, '{ resolutionPapers { id } }');
	const share = (person: string) =>
		run(person, 'mutation { createPaperShareCode(paperId: "paper", permission: EDIT) { code } }');

	it('is read by its editors and the team, not by other delegations', async () => {
		expect(await papers('anna')).toEqual({ data: { resolutionPapers: [{ id: 'paper' }] } });
		expect(await papers('chair')).toEqual({ data: { resolutionPapers: [{ id: 'paper' }] } });
		expect(await papers('claire')).toEqual({ data: { resolutionPapers: [] } });
		expect(await papers('outsider')).toEqual({ data: { resolutionPapers: [] } });
	});

	it.each(['anna', 'chair'])('gets a share code from %s', async (person) => {
		expect((await share(person)).data).toMatchObject({
			createPaperShareCode: { code: expect.stringMatching(/^[A-Z2-9]{8}$/) }
		});
	});

	it.each([
		['another delegation', 'claire'],
		['the team of another conference', 'outsider']
	])('gets no share code from %s', async (_case, person) => {
		expect((await share(person)).errors).toMatchObject([{ extensions: { code: 'NOT_FOUND' } }]);
		expect(await db.query.paperShareCode.findMany()).toEqual([]);
	});

	it('takes no more codes from somebody who keeps guessing', async () => {
		const guess = () => run('guesser', 'mutation { redeemPaperShareCode(code: "AAAAAA") }');
		for (let i = 0; i < 20; i++) await guess();
		expect((await guess()).errors).toMatchObject([
			{ message: 'Too many share codes tried. Wait a few minutes and try again.' }
		]);
	});

	it('is sponsored by the delegations of its own committee only', async () => {
		await db.insert(schema.paperShareCode).values([
			{ paperId: 'paper', code: 'SPONSR', permission: 'SPONSOR' },
			{ paperId: 'paper', code: 'EDITOR', permission: 'EDIT' }
		]);
		await db
			.update(schema.conferenceUser)
			.set({ committeeMemberId: 'sc-fra' })
			.where(eq(schema.conferenceUser.id, 'claire'));
		const redeem = (code: string) =>
			run('claire', `mutation { redeemPaperShareCode(code: "${code}") }`);
		expect((await redeem('SPONSR')).errors).toHaveLength(1);
		expect(await redeem('EDITOR')).toEqual({ data: { redeemPaperShareCode: true } });
		expect(await db.query.paperSponsor.findMany()).toEqual([]);
	});

	it('takes in whoever redeems its code, within the conference', async () => {
		await db
			.insert(schema.paperShareCode)
			.values({ paperId: 'paper', code: 'ABCDEF', permission: 'EDIT' });
		const redeem = (person: string) =>
			run(person, 'mutation { redeemPaperShareCode(code: "ABCDEF") }');
		const editors = async () =>
			(await db.query.paperEditor.findMany()).map((editor) => editor.conferenceUserId).sort();

		expect((await redeem('outsider')).errors).toMatchObject([
			{ extensions: { code: 'NOT_FOUND' } }
		]);
		expect(await editors()).toEqual(['anna']);
		expect(await redeem('claire')).toEqual({ data: { redeemPaperShareCode: true } });
		expect(await editors()).toEqual(['anna', 'claire']);
	});
});

describe('updateCommittee', () => {
	beforeEach(async () => {
		await db.insert(schema.agendaItem).values([
			{ id: 'item', committeeId: 'ga', title: 'Peace' },
			{ id: 'sc-item', committeeId: 'sc', title: 'Security' }
		]);
	});

	const activate = (person: string, item = 'item') =>
		run(person, `mutation { updateCommittee(id: "ga", activeAgendaItemId: "${item}") { id } }`);
	const state = async () => ({
		active: (await db.query.committee.findFirst({ where: { id: 'ga' } }))?.activeAgendaItemId,
		topicChanges: (await db.query.committeeTopicChangedTimestamp.findMany()).length
	});

	it('lets the chair move on to an agenda item, and records when', async () => {
		expect(await activate('chair')).toEqual({ data: { updateCommittee: { id: 'ga' } } });
		expect(await state()).toEqual({ active: 'item', topicChanges: 1 });
	});

	it.each([
		['a delegate', 'anna'],
		['the team of another conference', 'outsider']
	])('changes and records nothing for %s', async (_case, person) => {
		await activate(person);
		expect(await state()).toEqual({ active: null, topicChanges: 0 });
	});

	it('refuses the agenda item of another committee', async () => {
		expect((await activate('chair', 'sc-item')).errors).toMatchObject([
			{ extensions: { code: 'NOT_FOUND' } }
		]);
		expect(await state()).toEqual({ active: null, topicChanges: 0 });
	});
});

describe('a voting session', () => {
	beforeEach(async () => {
		await db.insert(schema.votingSession).values({
			id: 'vote',
			committeeId: 'ga',
			mode: 'ROLL_CALL',
			majority: 'SIMPLE',
			majorityAmount: 2,
			withAbstentions: true
		});
		await db.update(schema.committee).set({ activeVotingSessionId: 'vote' });
	});

	const votesPro = async () =>
		(await db.query.votingSession.findFirst({ where: { id: 'vote' } }))?.votesPro;

	it.each([
		['a delegate', 'anna'],
		['the team of another conference', 'outsider']
	])('keeps its count from %s', async (_case, person) => {
		await run(person, 'mutation { updateVotingSession(id: "vote", votesPro: 99) { id } }');
		await run(person, 'mutation { completeVotingSession(id: "vote", outcome: ADOPTED) }');
		expect(await votesPro()).toBe(0);
		expect(await db.query.committee.findFirst({ where: { id: 'ga' } })).toMatchObject({
			activeVotingSessionId: 'vote'
		});
	});

	it('takes the count of the chair', async () => {
		await run('chair', 'mutation { updateVotingSession(id: "vote", votesPro: 3) { id } }');
		expect(await votesPro()).toBe(3);
	});
});

const notFound = [{ extensions: { code: 'NOT_FOUND' } }];

describe('the whiteboard', () => {
	const write = (html: string) =>
		run(
			'chair',
			`mutation { updateCommittee(id: "ga", whiteboardContent: ${JSON.stringify(html)}) { id } }`
		);
	const stored = async () =>
		(await db.query.committee.findFirst({ where: { id: 'ga' } }))?.whiteboardContent;

	it('stores only what its editor writes', async () => {
		await write('<p>Hello</p><img src="x" onerror="alert(1)"><script>alert(1)</script>');
		expect(await stored()).toBe('<p>Hello</p><img src="x" />');
	});

	it('hands out older content cleaned', async () => {
		await db
			.update(schema.committee)
			.set({ whiteboardContent: '<p onclick="alert(1)">Old</p>' })
			.where(eq(schema.committee.id, 'ga'));
		expect(await run('anna', '{ committee(id: "ga") { whiteboardContent } }')).toEqual({
			data: { committee: { whiteboardContent: '<p>Old</p>' } }
		});
	});

	it('can be emptied, and stays when an update leaves it out', async () => {
		await write('<p>Hello</p>');
		await run('chair', 'mutation { updateCommittee(id: "ga", stateOfDebate: "x") { id } }');
		expect(await stored()).toBe('<p>Hello</p>');
		await write('');
		expect(await stored()).toBe('');
	});
});

describe('ids of somewhere else', () => {
	beforeEach(async () => {
		await db.insert(schema.agendaItem).values([
			{ id: 'item', committeeId: 'ga', title: 'Peace' },
			{ id: 'sc-item', committeeId: 'sc', title: 'Security' }
		]);
		await db.insert(schema.speakersList).values({
			id: 'list',
			agendaItemId: 'item',
			type: 'SPEAKERS_LIST',
			speakingTime: 60
		});
		await db.insert(schema.resolutionPaper).values(
			['paper', 'draft', 'other-paper'].map((id) => ({
				id,
				committeeId: 'ga',
				agendaItemId: 'item',
				creatorCommitteeMemberId: 'ga-deu',
				status: id === 'draft' ? ('WORKING_PAPER' as const) : ('SUBMITTED' as const)
			}))
		);
		await db.insert(schema.votingSession).values(
			['ga', 'sc'].map((committeeId) => ({
				id: `${committeeId}-vote`,
				committeeId,
				mode: 'ROLL_CALL' as const,
				majority: 'SIMPLE' as const,
				majorityAmount: 2,
				withAbstentions: true
			}))
		);
		await db.insert(schema.rollCallSession).values(
			['ga', 'sc'].map((committeeId) => ({
				id: `${committeeId}-roll`,
				committeeId,
				currentMemberIndex: 0
			}))
		);
		await db.insert(schema.resolutionComment).values({
			id: 'comment',
			paperId: 'other-paper',
			authorConferenceUserId: 'anna',
			content: 'Agreed'
		});
		await db.update(schema.committee).set({ amendmentSubmissionOpen: true });
	});

	it.each([
		['an editor', 'addPaperEditor(paperId: "paper", conferenceUserId: "ID") { id }', 'outsider'],
		[
			'an agenda item',
			'createResolutionPaper(committeeId: "ga", agendaItemId: "ID", creatorCommitteeMemberId: "ga-deu") { id }',
			'sc-item'
		],
		[
			'a proposer',
			'createAmendment(paperId: "paper", type: DELETE, targetClauseId: "a", proposerCommitteeMemberId: "ID") { id }',
			'sc-fra'
		],
		['a sponsor', 'addPaperSponsor(paperId: "paper", committeeMemberId: "ID") { id }', 'sc-fra'],
		[
			'a speaker',
			'addSpeakerOnList(speakersListId: "list", committeeMemberId: "ID") { id }',
			'sc-fra'
		],
		[
			'the comment replied to',
			'createResolutionComment(paperId: "paper", content: "x", parentCommentId: "ID") { id }',
			'comment'
		],
		[
			'the vote on a paper',
			'concludeResolutionPaperVote(paperId: "paper", votingSessionId: "ID") { id }',
			'sc-vote'
		],
		[
			'the vote on a clause',
			'linkOperativeClauseVote(paperId: "paper", clauseId: "a", votingSessionId: "ID") { id }',
			'sc-vote'
		]
	])('are refused for %s', async (_case, field, id) => {
		expect((await run('chair', `mutation { ${field.replace('ID', id)} }`)).errors).toMatchObject(
			notFound
		);
	});

	it.each([
		['an editor', 'addPaperEditor(paperId: "paper", conferenceUserId: "claire") { id }'],
		['a sponsor', 'addPaperSponsor(paperId: "paper", committeeMemberId: "ga-fra") { id }'],
		['a speaker', 'addSpeakerOnList(speakersListId: "list", committeeMemberId: "ga-fra") { id }'],
		[
			'the vote on a clause',
			'linkOperativeClauseVote(paperId: "paper", clauseId: "a", votingSessionId: "ga-vote") { id }'
		]
	])('are no hurdle for %s of the committee', async (_case, field) => {
		expect((await run('chair', `mutation { ${field} }`)).errors).toBeUndefined();
	});

	it('are refused for a roll call, whose seats stay as they were', async () => {
		const present = (session: string) =>
			run(
				'chair',
				`mutation { setPresenceForCommitteeMembers(ids: ["ga-deu"], present: true, rollCallSessionId: "${session}") { id } }`
			);
		const seat = () => db.query.committeeMember.findFirst({ where: { id: 'ga-deu' } });
		const before = (await seat())?.present;
		expect((await present('sc-roll')).errors).toHaveLength(1);
		expect((await seat())?.present).toBe(before);
		expect((await present('ga-roll')).errors).toBeUndefined();
	});

	it('take a delegate’s amendment only where they read the paper', async () => {
		const amend = (paper: string) =>
			run(
				'claire',
				`mutation { createAmendment(paperId: "${paper}", type: DELETE, targetClauseId: "a") { status } }`
			);
		expect((await amend('draft')).errors).toMatchObject(notFound);
		expect(await amend('paper')).toEqual({ data: { createAmendment: { status: 'PENDING' } } });
	});
});

describe('deciding on an amendment', () => {
	const chair = async (field: string) => {
		const { data, errors } = await run('chair', `mutation { ${field} }`);
		return { errors, id: (Object.values(data ?? {})[0] as { id?: string } | undefined)?.id };
	};

	it('applies it once', async () => {
		await db.insert(schema.agendaItem).values({ id: 'item', committeeId: 'ga', title: 'Peace' });
		const { id: paper } = await chair(
			'createResolutionPaper(committeeId: "ga", agendaItemId: "item", creatorCommitteeMemberId: "ga-deu") { id }'
		);
		const { id: amendment } = await chair(
			`createAmendment(paperId: "${paper}", type: ADD, newContent: "Requests more", proposerCommitteeMemberId: "ga-fra") { id }`
		);
		const accept = () => chair(`acceptAmendment(id: "${amendment}") { id }`);

		const answers = await Promise.all([accept(), accept()]);
		expect(answers.filter(({ errors }) => errors)).toHaveLength(1);
		expect((await accept()).errors).toHaveLength(1);

		const snapshots = await db.query.paperContentSnapshot.findMany();
		expect(snapshots).toHaveLength(1);
		expect(JSON.parse(snapshots[0].content).operative).toHaveLength(1);
	});
});

describe('what only some of the team may do', () => {
	it('keeps corrections of the presence log to admins', async () => {
		const insert = (person: string) =>
			run(
				person,
				'mutation { insertPresenceEvent(conferenceUserId: "anna", committeeId: "ga", present: true) { present } }'
			);
		expect((await insert('chair')).errors).toMatchObject(notFound);
		await db
			.update(schema.conferenceUser)
			.set({ conferenceUserType: 'ADMIN' })
			.where(eq(schema.conferenceUser.id, 'chair'));
		expect(await insert('chair')).toEqual({ data: { insertPresenceEvent: { present: true } } });
	});

	it('keeps snapshots of a working paper to the team', async () => {
		await db.insert(schema.agendaItem).values({ id: 'item', committeeId: 'ga', title: 'Peace' });
		await run(
			'anna',
			'mutation { createResolutionPaper(committeeId: "ga", agendaItemId: "item") { id } }'
		);
		const paper = await db.query.resolutionPaper.findFirst();
		const snapshot = (person: string) =>
			run(person, `mutation { createManualSnapshot(paperId: "${paper?.id}") { trigger } }`);
		expect((await snapshot('anna')).errors).toMatchObject(notFound);
		expect(await snapshot('chair')).toEqual({
			data: { createManualSnapshot: { trigger: 'MANUAL' } }
		});
	});
});

describe('somebody with no rights', () => {
	beforeEach(async () => {
		await db.insert(schema.agendaItem).values({ id: 'item', committeeId: 'ga', title: 'Peace' });
		await db.insert(schema.resolutionPaper).values({
			id: 'paper',
			committeeId: 'ga',
			agendaItemId: 'item',
			creatorCommitteeMemberId: 'ga-deu'
		});
		await db
			.insert(schema.paperSponsor)
			.values({ id: 'sponsor', paperId: 'paper', committeeMemberId: 'ga-deu' });
		await db.insert(schema.amendment).values({
			id: 'amendment',
			paperId: 'paper',
			proposerCommitteeMemberId: 'ga-deu',
			type: 'DELETE',
			status: 'ACCEPTED'
		});
		await db.update(schema.committee).set({ activeDraftResolutionId: 'paper' });
	});

	// each ID exists for the first document and does not for the second
	it.each([
		['setActiveDraftResolution(committeeId: "ID", paperId: "paper") { id }', 'ga'],
		['setActiveAmendment(committeeId: "ID", amendmentId: "amendment") { id }', 'ga'],
		['updateCommittee(id: "ID", name: "x") { id }', 'ga'],
		['submitAmendment(id: "ID") { id }', 'amendment'],
		['removePaperSponsor(id: "ID")', 'sponsor'],
		['createRequest(committeeId: "ID", requestTypeId: "x") { id }', 'ga']
	])('cannot tell whether an id exists from %s', async (field, id) => {
		const answer = (value: string) => run('outsider', `mutation { ${field.replace('ID', value)} }`);
		const existing = await answer(id);
		expect(existing.errors).toMatchObject(notFound);
		expect(existing).toEqual(await answer('missing'));
	});

	it('does not mark an amendment as presented', async () => {
		await run(
			'outsider',
			'mutation { setActiveAmendment(committeeId: "ga", amendmentId: "amendment") { id } }'
		);
		expect((await db.query.amendment.findFirst())?.presentedAt).toBeNull();
	});
});

describe('a display', () => {
	const display = { id: 'pi', secretHash: 'hash' };
	/** Signed in by the chair, whose rights it must not have. */
	const show = (query: string, as = display) => run('chair', query, jsonPost, as);

	beforeEach(async () => {
		await db.delete(schema.displayDevice);
		await db
			.insert(schema.displayDevice)
			.values({ ...display, conferenceId: 'mun', provisionedByUserId: 'chair' });
	});

	it('reads its conference, and no address of the people in it', async () => {
		expect(await show('{ committees(orderBy: { id: asc }) { id } }')).toEqual({
			data: { committees: [{ id: 'ga' }, { id: 'sc' }] }
		});
		const { data } = await show('{ conferenceUsers { id userEmail name } }');
		expect(data?.conferenceUsers).toHaveLength(3);
		for (const user of data?.conferenceUsers as object[]) {
			expect(user).toMatchObject({ userEmail: null, name: null });
		}
	});

	it('never shows a working paper, nor its secret', async () => {
		await db.insert(schema.agendaItem).values({ id: 'item', committeeId: 'ga', title: 'Peace' });
		const paper = { committeeId: 'ga', agendaItemId: 'item', creatorCommitteeMemberId: 'ga-deu' };
		await db.insert(schema.resolutionPaper).values([
			{ id: 'working', ...paper },
			{ id: 'submitted', ...paper, status: 'SUBMITTED' }
		]);
		expect((await show('{ resolutionPapers { id } }')).data).toEqual({
			resolutionPapers: [{ id: 'submitted' }]
		});
		expect(
			(await show('{ displayDevices { id paired secretHash retiredSecretHashes } }')).data
		).toEqual({
			displayDevices: [{ id: 'pi', paired: true, secretHash: null, retiredSecretHashes: null }]
		});
	});

	it.each([
		['revoked', { revoked: true }],
		['paired anew', { secretHash: 'another' }],
		['of somebody who left the team', { provisionedByUserId: 'anna' }]
	])('reads nothing once it is %s', async (_case, change) => {
		await db.update(schema.displayDevice).set(change);
		expect((await show('{ committees { id } }')).data).toEqual({ committees: [] });
	});

	it.each([
		['directly', 'mutation { updateCommittee(id: "ga", stateOfDebate: "changed") { id } }'],
		[
			'behind a fragment',
			'mutation { ...F } fragment F on Mutation { updateCommittee(id: "ga", stateOfDebate: "changed") { id } }'
		]
	])('writes nothing, asked %s', async (_case, mutation) => {
		expect((await show(mutation)).errors).toMatchObject([
			{ message: "Display kiosks are read-only: 'updateCommittee' is not permitted." }
		]);
		expect((await db.query.committee.findFirst({ where: { id: 'ga' } }))?.stateOfDebate).toBeNull();
	});

	it('registers itself with its own secret only', async () => {
		const register = (as: typeof display) =>
			show('mutation { registerDisplayDevice(id: "pi") { id } }', as);
		expect(await register(display)).toEqual({ data: { registerDisplayDevice: { id: 'pi' } } });
		expect((await register({ id: 'pi', secretHash: 'stolen' })).errors).toHaveLength(1);
		expect((await db.query.displayDevice.findFirst())?.secretHash).toBe('hash');
	});
});
