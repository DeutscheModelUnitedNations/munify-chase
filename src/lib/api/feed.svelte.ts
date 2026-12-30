import { uniqueRows } from '#lib/helpers/uniqueRows';

/** Rows a feed loads at once. At most the server's limit for a list, see `LIST_PAGE_SIZE`. */
const FEED_PAGE_SIZE = 50;

type FeedOptions<Row> = {
	/**
	 * Asks for one page, live or once. Pass `paging` on into its `__args`, next to an `orderBy`:
	 * without one, pages may repeat rows and miss others.
	 */
	page: (paging: { limit: number; offset: number }) => PromiseLike<readonly Row[]>;
	/** Asks the server how many rows there are, with the `where` of `page` */
	count: () => PromiseLike<number>;
	pageSize?: number;
};

/**
 * A long list that is loaded page by page while its reader scrolls. `InfiniteList` shows one.
 *
 * Only for lists that are shown from the top. One that is counted, filtered or searched in the
 * client has to be whole: leave its `limit` out, and the client loads all of it.
 */
export class Feed<Row extends { id: string }> {
	readonly #options: Required<FeedOptions<Row>>;
	/** The pages as the client answers them, so each stays live by itself */
	#pages = $state.raw<(readonly Row[])[]>([]);
	#counted = $state(0);
	isLoading = $state(false);
	/** Whether the last page could not be loaded, so that only the reader tries again */
	hasFailed = $state(false);

	readonly rows = $derived(uniqueRows(this.#pages.flatMap((page) => [...page])));
	/** A page that isn't full is the last one */
	readonly hasMore = $derived((this.#pages.at(-1)?.length ?? 0) >= this.pageSize);
	/** How many rows the server has. Its answer may lag behind the live rows. */
	readonly total = $derived(
		this.hasMore ? Math.max(this.#counted, this.rows.length) : this.rows.length
	);

	constructor(
		options: Required<FeedOptions<Row>>,
		{ firstPage, count }: { firstPage: readonly Row[]; count: number }
	) {
		this.#options = options;
		this.#pages = [firstPage];
		this.#counted = count;
	}

	get pageSize() {
		return this.#options.pageSize;
	}

	async loadMore() {
		if (this.isLoading) return;
		this.isLoading = true;
		this.hasFailed = false;
		try {
			const offset = this.#pages.length * this.pageSize;
			const [page] = await Promise.all([
				this.#options.page({ limit: this.pageSize, offset }),
				this.recount()
			]);
			this.#pages = [...this.#pages, page];
		} catch (error) {
			this.hasFailed = true;
			throw error;
		} finally {
			this.isLoading = false;
		}
	}

	/** Counts have no live query, so whoever shows the total asks again when the rows change */
	async recount() {
		this.#counted = await this.#options.count();
	}
}

/**
 * Starts a feed with its first page.
 *
 * @example
 * ```ts
 * const events = await loadFeed({
 * 	page: (paging) =>
 * 		client.subscribe.presenceEvents({
 * 			__args: { where, orderBy: { timestamp: 'desc' }, ...paging },
 * 			id: true
 * 		}),
 * 	count: () => client.query.presenceEventsCount({ __args: { where } })
 * });
 * ```
 */
export async function loadFeed<Row extends { id: string }>(options: FeedOptions<Row>) {
	const settings = { pageSize: FEED_PAGE_SIZE, ...options };
	const [firstPage, count] = await Promise.all([
		settings.page({ limit: settings.pageSize, offset: 0 }),
		settings.count()
	]);
	return new Feed(settings, { firstPage, count });
}
