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
"[project]/src/app/api/steam/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "dynamic",
    ()=>dynamic
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
;
const dynamic = 'force-dynamic';
const STEAM_ID_PATTERN = /^7656119\d{10}$/;
// Cloudflare Workers cap the number of subrequests (outbound `fetch` calls)
// allowed per invocation — the keyless community-XML path below makes one
// per id, so a busy server's full roster can exceed that ceiling. Kept
// comfortably under the lowest published limit (50, on the Free plan).
const MAX_IDS = 45;
const CACHE_SECONDS = 3_600;
async function GET(request) {
    const params = new URL(request.url).searchParams;
    const ids = (params.get('ids') ?? '').split(',').map((id)=>id.trim()).filter((id)=>STEAM_ID_PATTERN.test(id)).slice(0, MAX_IDS);
    if (ids.length === 0) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            profiles: []
        }, {
            status: 200
        });
    }
    const apiKey = process.env.STEAM_API_KEY;
    try {
        const profiles = apiKey ? await fetchViaWebApi(ids, apiKey) : (await mapWithConcurrency(ids, 6, fetchViaCommunityXml)).filter((p)=>p !== null);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            profiles
        }, {
            headers: {
                'Cache-Control': `public, max-age=${CACHE_SECONDS}, s-maxage=${CACHE_SECONDS}, stale-while-revalidate=86400`
            }
        });
    } catch  {
        // A failed profile lookup is cosmetic — degrade to ids rather than break
        // the panel that triggered it.
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            profiles: []
        }, {
            status: 200
        });
    }
}
/**
 * Runs `fn` over `items` with at most `limit` in flight at once.
 *
 * The community XML path fires one upstream request per id with no batching
 * API of its own — sending them all at once (as a single `Promise.all`) put
 * dozens of simultaneous requests at Steam from one edge location on a busy
 * server, which its unauthenticated endpoint rate-limits, permanently
 * blanking out whichever drivers/dispatchers lost that race (the failure
 * then sat cached for the full hour below). Capping concurrency spreads the
 * burst out instead.
 */ async function mapWithConcurrency(items, limit, fn) {
    const results = new Array(items.length);
    let next = 0;
    async function worker() {
        while(next < items.length){
            const index = next++;
            results[index] = await fn(items[index]);
        }
    }
    await Promise.all(Array.from({
        length: Math.min(limit, items.length)
    }, worker));
    return results;
}
async function fetchViaWebApi(ids, apiKey) {
    const url = new URL('https://api.steampowered.com/ISteamUser/GetPlayerSummaries/v2/');
    url.searchParams.set('key', apiKey);
    url.searchParams.set('steamids', ids.join(','));
    const response = await fetch(url, {
        cf: {
            cacheTtl: CACHE_SECONDS
        }
    });
    if (!response.ok) throw new Error(`Steam Web API ${response.status}`);
    const json = await response.json();
    return (json.response?.players ?? []).map((player)=>({
            steamId: player.steamid,
            name: player.personaname,
            avatar: player.avatarfull ?? player.avatarmedium ?? null,
            profileUrl: player.profileurl ?? null
        }));
}
/** Keyless fallback. The community profile XML is public and needs no auth. */ async function fetchViaCommunityXml(steamId) {
    try {
        const response = await fetch(`https://steamcommunity.com/profiles/${steamId}?xml=1`, {
            headers: {
                Accept: 'text/xml'
            },
            cf: {
                cacheTtl: CACHE_SECONDS
            }
        });
        if (!response.ok) return null;
        const xml = await response.text();
        const pick = (tag)=>{
            // Check whether the CDATA wrapper matched at all, not the truthiness of
            // its capture — an empty CDATA (`<tag><![CDATA[]]></tag>`, which Steam
            // returns for profiles with no persona name set) has a falsy capture
            // group, and falling through in that case made the plain regex below
            // recapture the literal `<![CDATA[]]>` wrapper text as the "name".
            const cdata = new RegExp(`<${tag}><!\\[CDATA\\[(.*?)\\]\\]></${tag}>`, 's').exec(xml);
            if (cdata) return cdata[1]?.trim() || null;
            const plain = new RegExp(`<${tag}>(.*?)</${tag}>`, 's').exec(xml);
            return plain?.[1]?.trim() || null;
        };
        const name = pick('steamID');
        if (!name) return null;
        return {
            steamId,
            name,
            avatar: pick('avatarFull') ?? pick('avatarMedium'),
            profileUrl: pick('profileUrl')
        };
    } catch  {
        // Thrown, not just a bad response — most likely Cloudflare's per-invocation
        // subrequest cap tripping partway through a big roster. Treating it as
        // "this one profile is unresolved" keeps whichever profiles fetched
        // successfully before the cap instead of the outer catch discarding the
        // whole batch (see the module note above `MAX_IDS`).
        return null;
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__12cj2tf._.js.map