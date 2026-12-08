module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[project]/src/lib/simrail/endpoints.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Upstream endpoint registry.
 *
 * SimRail spreads its API across three origins on non-standard ports. Keeping
 * that mapping in one allow-listed table means the proxy can never be coerced
 * into fetching an arbitrary URL from a client-supplied path.
 */ __turbopack_context__.s([
    "RESOURCES",
    ()=>RESOURCES,
    "SERVER_CODE_PATTERN",
    ()=>SERVER_CODE_PATTERN,
    "SIMRAIL_HOSTS",
    ()=>SIMRAIL_HOSTS,
    "TRAIN_NUMBER_PATTERN",
    ()=>TRAIN_NUMBER_PATTERN,
    "isResourceKey",
    ()=>isResourceKey
]);
const SIMRAIL_HOSTS = {
    /** Live game state. */ panel: 'https://panel.simrail.eu:8084',
    /** Timetables and clock. */ api: 'https://api1.aws.simrail.eu:8082',
    /** EDR (dispatcher board). Plain HTTP upstream — never expose directly. */ edr: 'http://api1.aws.simrail.eu:8092'
};
const q = (server)=>`serverCode=${encodeURIComponent(server)}`;
const RESOURCES = {
    servers: {
        build: ()=>`${SIMRAIL_HOSTS.panel}/servers-open`,
        requiresServer: false,
        ttl: 60
    },
    stations: {
        build: (p)=>`${SIMRAIL_HOSTS.panel}/stations-open?${q(p.get('server'))}`,
        requiresServer: true,
        ttl: 40
    },
    trains: {
        build: (p)=>`${SIMRAIL_HOSTS.panel}/trains-open?${q(p.get('server'))}`,
        requiresServer: true,
        ttl: 15
    },
    positions: {
        build: (p)=>`${SIMRAIL_HOSTS.panel}/train-positions-open?${q(p.get('server'))}`,
        requiresServer: true,
        ttl: 5
    },
    time: {
        build: (p)=>`${SIMRAIL_HOSTS.api}/api/getTime?${q(p.get('server'))}`,
        requiresServer: true,
        ttl: 15
    },
    timezone: {
        build: (p)=>`${SIMRAIL_HOSTS.api}/api/getTimeZone?${q(p.get('server'))}`,
        requiresServer: true,
        ttl: 600
    },
    timetable: {
        build: (p)=>{
            const train = p.get('train');
            const base = `${SIMRAIL_HOSTS.api}/api/getAllTimetables?${q(p.get('server'))}`;
            return train ? `${base}&train=${encodeURIComponent(train)}` : base;
        },
        requiresServer: true,
        ttl: 300
    }
};
function isResourceKey(value) {
    return Object.hasOwn(RESOURCES, value);
}
const SERVER_CODE_PATTERN = /^[a-z0-9]{2,8}$/i;
const TRAIN_NUMBER_PATTERN = /^[a-z0-9]{1,10}$/i;
}),
"[project]/src/app/api/simrail/[resource]/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "dynamic",
    ()=>dynamic
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$endpoints$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/simrail/endpoints.ts [app-route] (ecmascript)");
;
;
const dynamic = 'force-dynamic';
const UPSTREAM_TIMEOUT_MS = 8_000;
async function GET(request, context) {
    const { resource } = await context.params;
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$endpoints$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isResourceKey"])(resource)) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: `Unknown resource "${resource}"`
        }, {
            status: 404
        });
    }
    const def = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$endpoints$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["RESOURCES"][resource];
    const params = new URL(request.url).searchParams;
    const server = params.get('server');
    if (def.requiresServer) {
        if (!server) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Missing "server" query parameter'
            }, {
                status: 400
            });
        }
        if (!__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$endpoints$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["SERVER_CODE_PATTERN"].test(server)) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Malformed server code'
            }, {
                status: 400
            });
        }
    }
    const train = params.get('train');
    if (train && !__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$endpoints$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["TRAIN_NUMBER_PATTERN"].test(train)) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Malformed train number'
        }, {
            status: 400
        });
    }
    const upstreamUrl = def.build(params);
    const controller = new AbortController();
    const timeout = setTimeout(()=>controller.abort(), UPSTREAM_TIMEOUT_MS);
    try {
        const upstream = await fetch(upstreamUrl, {
            signal: controller.signal,
            headers: {
                Accept: 'application/json',
                'User-Agent': 'simrail-live-map (+https://github.com/)'
            },
            // Cloudflare edge cache: collapses concurrent viewers onto one origin hit.
            cf: {
                cacheTtl: def.ttl,
                cacheEverything: true
            },
            // Opt out of Next's own Data Cache — `cf.cacheTtl` above is the cache that
            // matters in production, and layering the two makes staleness harder to
            // reason about (and breaks fast-moving resources in `next dev`).
            cache: 'no-store'
        });
        if (!upstream.ok) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: `Upstream responded ${upstream.status}`,
                resource
            }, {
                status: 502
            });
        }
        const body = await upstream.text();
        return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"](body, {
            status: 200,
            headers: {
                'Content-Type': 'application/json; charset=utf-8',
                // Browser and CDN need opposite policies here, so they get separate
                // headers. A shared `stale-while-revalidate` would let the *browser*
                // reuse a stale body for the whole window, which silently freezes the
                // map: the poll fires on schedule but returns identical coordinates,
                // so nothing moves and no heading can ever be derived.
                'Cache-Control': 'no-store',
                'CDN-Cache-Control': `public, s-maxage=${def.ttl}, stale-while-revalidate=${def.ttl * 4}`,
                'X-Simrail-Resource': resource
            }
        });
    } catch (error) {
        const aborted = error instanceof Error && error.name === 'AbortError';
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: aborted ? 'Upstream timed out' : 'Upstream request failed',
            resource
        }, {
            status: aborted ? 504 : 502
        });
    } finally{
        clearTimeout(timeout);
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0cbsp7a._.js.map