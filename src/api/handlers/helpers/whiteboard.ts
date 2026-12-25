import sanitizeHtml from 'sanitize-html';

/**
 * The whiteboard's HTML with only what its editor can write (`whiteboardEditorConfig.ts`): the
 * chair's browser sends it, and everybody in the committee renders it.
 */
export function cleanWhiteboard(html: string | null) {
	if (!html) return html;
	return sanitizeHtml(html, {
		allowedTags: [
			...['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'br', 'hr', 'blockquote'],
			...['ul', 'ol', 'li', 'strong', 'em', 's', 'u', 'code', 'a', 'img']
		],
		allowedAttributes: {
			a: ['href', 'target', 'rel'],
			img: ['src', 'alt', 'title', 'width', 'height'],
			ol: ['start', 'type']
		},
		allowedSchemes: ['http', 'https', 'mailto', 'tel'],
		allowedSchemesByTag: { img: ['http', 'https', 'data'] }
	});
}
