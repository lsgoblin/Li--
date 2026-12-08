import { defineCloudflareConfig } from '@opennextjs/cloudflare';

/**
 * Adapter config for deploying this Next.js app to Cloudflare.
 *
 * No incremental cache is configured: every route here is either static or
 * `force-dynamic`, and the freshness that matters lives in the edge cache
 * headers set by the proxy route handler.
 */
export default defineCloudflareConfig({});
