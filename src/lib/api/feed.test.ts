import { describe, expect, it, vi } from 'vitest';
import { loadFeed } from './feed.svelte';

const rows = (from: number, to: number) =>
	Array.from({ length: to - from }, (_, index) => ({ id: `e${from + index}` }));

function feedOf(all: { id: string }[], pageSize = 10) {
	const page = vi.fn(({ limit, offset }: { limit: number; offset: number }) =>
		Promise.resolve(all.slice(offset, offset + limit))
	);
	const count = vi.fn(() => Promise.resolve(all.length));
	return { page, count, feed: loadFeed({ page, count, pageSize }) };
}

describe('loadFeed', () => {
	it('starts with a page and what the server counts', async () => {
		const feed = await feedOf(rows(0, 25)).feed;
		expect(feed.rows).toEqual(rows(0, 10));
		expect(feed.total).toBe(25);
		expect(feed.hasMore).toBe(true);
	});

	it('loads page after page until one is not full', async () => {
		const { page, feed: loading } = feedOf(rows(0, 25));
		const feed = await loading;
		await feed.loadMore();
		await feed.loadMore();
		expect(feed.rows).toEqual(rows(0, 25));
		expect(feed.hasMore).toBe(false);
		expect(page).toHaveBeenLastCalledWith({ limit: 10, offset: 20 });
	});

	it('loads one page at a time', async () => {
		const { page, feed: loading } = feedOf(rows(0, 25));
		const feed = await loading;
		await Promise.all([feed.loadMore(), feed.loadMore()]);
		expect(page).toHaveBeenCalledTimes(2);
	});

	it('shows a row once that moved to the next page', async () => {
		const all = rows(0, 25);
		const feed = await feedOf(all).feed;
		all.unshift({ id: 'new' });
		await feed.loadMore();
		expect(feed.rows).toEqual(rows(0, 19));
	});

	it('trusts the rows where the count lags behind', async () => {
		const page = ({ offset }: { offset: number }) => Promise.resolve(rows(offset, offset + 10));
		const feed = await loadFeed({ page, count: () => Promise.resolve(3), pageSize: 10 });
		expect(feed.total).toBe(10);
	});

	it('keeps its rows when a page fails, and tries again', async () => {
		const { page, feed: loading } = feedOf(rows(0, 25));
		const feed = await loading;
		page.mockRejectedValueOnce(new Error('offline'));
		await expect(feed.loadMore()).rejects.toThrow('offline');
		expect(feed.hasFailed).toBe(true);
		expect(feed.rows).toHaveLength(10);
		await feed.loadMore();
		expect(feed.hasFailed).toBe(false);
		expect(feed.rows).toHaveLength(20);
	});
});
