import { r } from '#api/rumble';
import {
	isAdmin,
	isDisplayKiosk,
	isGlobalAdmin,
	isTeamInConference
} from '#api/services/authHelper';
import { userClaims } from './helpers/userClaims';

r.abilities.user.allow('read').when(({ context: { oidc } }) => {
	if (oidc?.user) {
		return {
			where: { id: oidc.user.sub }
		};
	}
});

r.abilities.user.allow('read').when(({ context: ctx }) => {
	return {
		where: {
			conferenceMemberships: {
				conference: isAdmin(ctx)
			}
		}
	};
});

//  needed to display comment author names
r.abilities.user.allow('read').when(({ context: ctx }) => {
	return {
		where: {
			conferenceMemberships: isTeamInConference(ctx)
		},
		columns: {
			id: true,
			givenName: true,
			familyName: true,
			preferredUsername: true,
			// The same address a team member reads as `conferenceUser.userEmail`: rumble only follows a
			// relation whose joined columns are readable, and conferenceUser.user joins on the email
			email: true,
			locale: false,
			createdAt: false,
			updatedAt: false
		}
	};
});

r.implementObject({ table: 'user' });

const UserClaims = r.objectType('UserClaims', {
	fields: {
		id: 'String',
		givenName: { type: 'String', nullable: true },
		familyName: { type: 'String', nullable: true },
		email: { type: 'String', nullable: true },
		preferredUsername: { type: 'String', nullable: true },
		locale: { type: 'String', nullable: true }
	}
});

r.implementQuery({ table: 'user' });

r.queryField('isGlobalAdmin', {
	type: 'Boolean',
	resolve: ({ context: ctx }) => {
		ctx.mustBeLoggedIn();
		return isGlobalAdmin(ctx);
	}
});

// Lets staff-facing pages detect "signed in as the shared Pi kiosk
// account" and point the user at their own login instead of showing a
// generic/confusing permission error.
r.queryField('isDisplayKiosk', {
	type: 'Boolean',
	resolve: ({ context: ctx }) => {
		ctx.mustBeLoggedIn();
		return isDisplayKiosk(ctx);
	}
});

r.queryField('currentUserClaims', {
	type: UserClaims,
	resolve: ({ context: ctx }) => userClaims(ctx.mustBeLoggedIn())
});
