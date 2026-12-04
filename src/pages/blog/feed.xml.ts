import type { APIRoute } from "astro";

import { createFeed } from "../../utils/feed";

export const GET: APIRoute = ({ site }) => createFeed(site);
