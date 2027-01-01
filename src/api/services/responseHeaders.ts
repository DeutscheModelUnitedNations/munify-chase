/** The response with its headers changed, a copy where they are immutable (passed on from fetch). */
export function withHeaders(response: Response, change: (headers: Headers) => void): Response {
	try {
		change(response.headers);
		return response;
	} catch {
		const copy = new Response(response.body, response);
		change(copy.headers);
		return copy;
	}
}
