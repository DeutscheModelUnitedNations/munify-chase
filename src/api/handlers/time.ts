import { r } from '#api/rumble';

r.queryField('serverTime', {
	type: 'DateTime',
	resolve: ({ context: ctx }) => {
		ctx.mustBeLoggedIn();
		return new Date();
	}
});
