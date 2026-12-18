import { describe, expect, it } from 'vitest';
import { print } from 'graphql';
import {
	mutationInput,
	mutationOperation,
	mutationToolsOf,
	needsConfirmation,
	previewOf,
	toolAnnotations,
	type ToolBuild
} from './mutationTools';
import { fixturePolicy, fixtureSchema } from './testing/fixture';

const build: ToolBuild = { policy: fixturePolicy, scopeArgument: 'conferenceId' };

function toolNamed(name: string) {
	const tool = mutationToolsOf({ build, schema: fixtureSchema }).tools.find(
		(candidate) => candidate.name === name
	);
	if (!tool) throw new Error(`no tool ${name}`);
	return tool;
}

describe('mutationToolsOf', () => {
	it('offers only the mutations that opted in, and reports the ones that cannot be tools', () => {
		const { tools, problems } = mutationToolsOf({ build, schema: fixtureSchema });
		expect(tools.map((tool) => tool.name)).toEqual(['renameCommittee', 'publishCommittee']);
		expect(problems).toEqual(['inviteUser needs email, which an assistant may not pass']);
	});

	it('takes the scope, the declared text and leaves out undeclared free text', () => {
		const tool = toolNamed('renameCommittee');
		expect(tool.inputSchema).toMatchObject({
			required: ['conferenceId', 'id', 'name'],
			properties: { conferenceId: { type: 'string' }, id: { type: 'string' } }
		});
		expect(Object.keys(tool.inputSchema.properties ?? {})).not.toContain('note');
		expect(tool.description).toContain('Not available to assistants');
	});

	it('works without a scope', () => {
		const tool = mutationToolsOf({
			build: { policy: fixturePolicy, scopeArgument: undefined },
			schema: fixtureSchema
		}).tools.find((candidate) => candidate.name === 'renameCommittee');
		expect(tool?.inputSchema.required).toEqual(['conferenceId', 'id', 'name']);
		expect(
			mutationInput({
				build: { policy: fixturePolicy, scopeArgument: undefined },
				input: { id: 'c' }
			})
		).toEqual({ scopeId: undefined, confirmed: false, args: { id: 'c' } });
	});
});

describe('calls', () => {
	it('previews an outward change until confirmed', () => {
		const tool = toolNamed('publishCommittee');
		const call = mutationInput({ build, input: { conferenceId: 'conf', id: 'c1' } });
		expect(call).toEqual({ scopeId: 'conf', confirmed: false, args: { id: 'c1' } });
		expect(needsConfirmation({ tool, args: call.args })).toBe(true);
		expect(previewOf({ tool, args: call.args })).toMatchObject({ preview: true });
		expect(toolAnnotations(tool)).toMatchObject({ openWorldHint: true, readOnlyHint: false });
	});

	it('builds the mutation with the call’s scope and selects only visible fields', () => {
		const tool = toolNamed('renameCommittee');
		const { document, variables } = mutationOperation({
			build,
			tool,
			args: { id: 'c1', name: 'GA' },
			scopeId: 'conf'
		});
		expect(variables).toEqual({ conferenceId: 'conf', id: 'c1', name: 'GA' });
		expect(print(document)).toContain(
			'renameCommittee(conferenceId: $conferenceId, id: $id, name: $name)'
		);
		expect(print(document)).toContain('conferenceId');
		expect(toolAnnotations(tool)).toMatchObject({ idempotentHint: true, destructiveHint: false });
	});
});
