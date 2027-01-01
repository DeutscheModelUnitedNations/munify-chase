import sanitizeHtml from 'sanitize-html';

/**
 * The whiteboard's HTML with only what its editor writes (`whiteboardEditorConfig.ts`). The
 * browser of a chair sends it, and everybody in the committee renders it as HTML.
 */
export function cleanWhiteboard(html: string) {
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
		// uploads and QR codes are stored as data URLs, which an <img> never runs scripts from
		allowedSchemesByTag: { img: ['http', 'https', 'data'] },
		allowProtocolRelative: false
	});
}
