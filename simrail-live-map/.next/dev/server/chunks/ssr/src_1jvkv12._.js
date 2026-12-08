module.exports = [
"[project]/src/lib/utils.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cn",
    ()=>cn,
    "compassPoint",
    ()=>compassPoint,
    "formatDelay",
    ()=>formatDelay,
    "formatDistance",
    ()=>formatDistance,
    "formatTime",
    ()=>formatTime,
    "hashHue",
    ()=>hashHue,
    "initials",
    ()=>initials
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/clsx/dist/clsx.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/tailwind-merge/dist/bundle-mjs.mjs [app-ssr] (ecmascript)");
;
;
function cn(...inputs) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["twMerge"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["clsx"])(inputs));
}
function formatTime(date) {
    if (!date) return '—';
    return `${String(date.getUTCHours()).padStart(2, '0')}:${String(date.getUTCMinutes()).padStart(2, '0')}`;
}
function formatDelay(minutes) {
    if (minutes === 0) return '0′';
    return `${minutes > 0 ? '+' : ''}${minutes}′`;
}
function formatDistance(meters) {
    if (meters === null || !Number.isFinite(meters)) return '—';
    if (meters < 1000) return `${Math.round(meters)} m`;
    return `${(meters / 1000).toFixed(2)} km`;
}
function compassPoint(bearing) {
    if (bearing === null) return '—';
    const points = [
        'N',
        'NNE',
        'NE',
        'ENE',
        'E',
        'ESE',
        'SE',
        'SSE',
        'S',
        'SSW',
        'SW',
        'WSW',
        'W',
        'WNW',
        'NW',
        'NNW'
    ];
    return points[Math.round(bearing / 22.5) % 16] ?? '—';
}
function hashHue(value) {
    let hash = 0;
    for(let i = 0; i < value.length; i += 1){
        hash = (hash << 5) - hash + value.charCodeAt(i);
        hash |= 0;
    }
    return Math.abs(hash) % 360;
}
function initials(name) {
    return name.split(/[\s_-]+/).filter(Boolean).slice(0, 2).map((part)=>part[0]?.toUpperCase() ?? '').join('');
}
}),
"[project]/src/components/ui/primitives.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Avatar",
    ()=>Avatar,
    "AvatarFallback",
    ()=>AvatarFallback,
    "AvatarImage",
    ()=>AvatarImage,
    "Badge",
    ()=>Badge,
    "ScrollArea",
    ()=>ScrollArea,
    "Separator",
    ()=>Separator,
    "Skeleton",
    ()=>Skeleton,
    "Tooltip",
    ()=>Tooltip,
    "TooltipContent",
    ()=>TooltipContent,
    "TooltipProvider",
    ()=>TooltipProvider,
    "TooltipTrigger",
    ()=>TooltipTrigger,
    "badgeVariants",
    ()=>badgeVariants
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$avatar$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@radix-ui/react-avatar/dist/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$separator$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@radix-ui/react-separator/dist/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$scroll$2d$area$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@radix-ui/react-scroll-area/dist/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$tooltip$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@radix-ui/react-tooltip/dist/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/class-variance-authority/dist/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
;
;
/* -------------------------------------------------------------------------- */ /*  Avatar                                                                    */ /* -------------------------------------------------------------------------- */ const Avatar = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["forwardRef"](({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$avatar$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Root"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full ring-1 ring-white/10', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/primitives.tsx",
        lineNumber: 19,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)));
Avatar.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$avatar$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Root"].displayName;
const AvatarImage = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["forwardRef"](({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$avatar$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Image"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('aspect-square h-full w-full object-cover', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/primitives.tsx",
        lineNumber: 34,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)));
AvatarImage.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$avatar$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Image"].displayName;
const AvatarFallback = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["forwardRef"](({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$avatar$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fallback"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('flex h-full w-full items-center justify-center rounded-full bg-secondary text-xs font-medium text-muted-foreground', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/primitives.tsx",
        lineNumber: 46,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)));
AvatarFallback.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$avatar$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fallback"].displayName;
/* -------------------------------------------------------------------------- */ /*  Badge                                                                     */ /* -------------------------------------------------------------------------- */ const badgeVariants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cva"])('inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium transition-colors', {
    variants: {
        variant: {
            default: 'border-transparent bg-primary/10 text-primary',
            secondary: 'border-white/[0.08] bg-secondary text-secondary-foreground',
            outline: 'border-border text-muted-foreground',
            success: 'border-emerald-500/20 bg-emerald-500/10 text-emerald-400',
            warning: 'border-amber-500/20 bg-amber-500/10 text-amber-400',
            danger: 'border-red-500/20 bg-red-500/10 text-red-400',
            info: 'border-sky-500/20 bg-sky-500/10 text-sky-400'
        }
    },
    defaultVariants: {
        variant: 'secondary'
    }
});
function Badge({ className, variant, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])(badgeVariants({
            variant
        }), className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/primitives.tsx",
        lineNumber: 84,
        columnNumber: 10
    }, this);
}
/* -------------------------------------------------------------------------- */ /*  Separator                                                                 */ /* -------------------------------------------------------------------------- */ const Separator = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["forwardRef"](({ className, orientation = 'horizontal', decorative = true, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$separator$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Root"], {
        ref: ref,
        decorative: decorative,
        orientation: orientation,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('shrink-0 bg-border', orientation === 'horizontal' ? 'h-px w-full' : 'h-full w-px', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/primitives.tsx",
        lineNumber: 95,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)));
Separator.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$separator$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Root"].displayName;
/* -------------------------------------------------------------------------- */ /*  ScrollArea                                                                */ /* -------------------------------------------------------------------------- */ const ScrollArea = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["forwardRef"](({ className, children, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$scroll$2d$area$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Root"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('relative overflow-hidden', className),
        ...props,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$scroll$2d$area$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Viewport"], {
                className: "h-full w-full rounded-[inherit] [&>div]:!block",
                children: children
            }, void 0, false, {
                fileName: "[project]/src/components/ui/primitives.tsx",
                lineNumber: 128,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$scroll$2d$area$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Scrollbar"], {
                orientation: "vertical",
                className: "flex touch-none select-none p-0.5 transition-colors duration-150 data-[orientation=vertical]:w-2",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$scroll$2d$area$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Thumb"], {
                    className: "relative flex-1 rounded-full bg-border"
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/primitives.tsx",
                    lineNumber: 135,
                    columnNumber: 7
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/components/ui/primitives.tsx",
                lineNumber: 131,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$scroll$2d$area$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Corner"], {}, void 0, false, {
                fileName: "[project]/src/components/ui/primitives.tsx",
                lineNumber: 137,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/primitives.tsx",
        lineNumber: 117,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)));
ScrollArea.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$scroll$2d$area$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Root"].displayName;
/* -------------------------------------------------------------------------- */ /*  Tooltip                                                                   */ /* -------------------------------------------------------------------------- */ const TooltipProvider = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$tooltip$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Provider"];
const Tooltip = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$tooltip$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Root"];
const TooltipTrigger = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$tooltip$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Trigger"];
const TooltipContent = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["forwardRef"](({ className, sideOffset = 6, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$tooltip$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Portal"], {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$tooltip$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Content"], {
            ref: ref,
            sideOffset: sideOffset,
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('z-[1500] overflow-hidden rounded-md border border-white/[0.08] bg-popover/95 px-2.5 py-1.5 text-xs text-popover-foreground shadow-xl backdrop-blur-xl animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95', className),
            ...props
        }, void 0, false, {
            fileName: "[project]/src/components/ui/primitives.tsx",
            lineNumber: 155,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/components/ui/primitives.tsx",
        lineNumber: 154,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)));
TooltipContent.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$tooltip$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Content"].displayName;
/* -------------------------------------------------------------------------- */ /*  Skeleton                                                                  */ /* -------------------------------------------------------------------------- */ function Skeleton({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('relative overflow-hidden rounded-md bg-secondary/60', className),
        ...props,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/[0.06] to-transparent"
        }, void 0, false, {
            fileName: "[project]/src/components/ui/primitives.tsx",
            lineNumber: 178,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/ui/primitives.tsx",
        lineNumber: 174,
        columnNumber: 5
    }, this);
}
;
}),
"[project]/src/components/ui/select.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Select",
    ()=>Select,
    "SelectContent",
    ()=>SelectContent,
    "SelectGroup",
    ()=>SelectGroup,
    "SelectItem",
    ()=>SelectItem,
    "SelectLabel",
    ()=>SelectLabel,
    "SelectSeparator",
    ()=>SelectSeparator,
    "SelectTrigger",
    ()=>SelectTrigger,
    "SelectValue",
    ()=>SelectValue
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@radix-ui/react-select/dist/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/check.js [app-ssr] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-down.js [app-ssr] (ecmascript) <export default as ChevronDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUp$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-up.js [app-ssr] (ecmascript) <export default as ChevronUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
const Select = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Root"];
const SelectGroup = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Group"];
const SelectValue = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Value"];
const SelectTrigger = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["forwardRef"](({ className, children, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Trigger"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('flex h-9 w-full items-center justify-between whitespace-nowrap rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background transition-colors placeholder:text-muted-foreground hover:bg-accent/40 focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1', className),
        ...props,
        children: [
            children,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Icon"], {
                asChild: true,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                    className: "h-4 w-4 shrink-0 opacity-50 transition-transform duration-200 data-[state=open]:rotate-180"
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/select.tsx",
                    lineNumber: 26,
                    columnNumber: 7
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/components/ui/select.tsx",
                lineNumber: 25,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/select.tsx",
        lineNumber: 16,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)));
SelectTrigger.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Trigger"].displayName;
const SelectScrollUpButton = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["forwardRef"](({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ScrollUpButton"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('flex cursor-default items-center justify-center py-1', className),
        ...props,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUp$3e$__["ChevronUp"], {
            className: "h-4 w-4"
        }, void 0, false, {
            fileName: "[project]/src/components/ui/select.tsx",
            lineNumber: 41,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/components/ui/select.tsx",
        lineNumber: 36,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)));
SelectScrollUpButton.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ScrollUpButton"].displayName;
const SelectScrollDownButton = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["forwardRef"](({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ScrollDownButton"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('flex cursor-default items-center justify-center py-1', className),
        ...props,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
            className: "h-4 w-4"
        }, void 0, false, {
            fileName: "[project]/src/components/ui/select.tsx",
            lineNumber: 55,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/components/ui/select.tsx",
        lineNumber: 50,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)));
SelectScrollDownButton.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ScrollDownButton"].displayName;
const SelectContent = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["forwardRef"](({ className, children, position = 'popper', ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Portal"], {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Content"], {
            ref: ref,
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('relative z-[1400] max-h-96 min-w-[10rem] max-w-[calc(100vw-2rem)] overflow-hidden rounded-lg border border-white/[0.08] bg-popover/95 text-popover-foreground shadow-2xl backdrop-blur-xl data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=top]:slide-in-from-bottom-2', position === 'popper' && 'data-[side=bottom]:translate-y-1 data-[side=top]:-translate-y-1', className),
            position: position,
            ...props,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SelectScrollUpButton, {}, void 0, false, {
                    fileName: "[project]/src/components/ui/select.tsx",
                    lineNumber: 75,
                    columnNumber: 7
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Viewport"], {
                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('p-1', position === 'popper' && 'h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]'),
                    children: children
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/select.tsx",
                    lineNumber: 76,
                    columnNumber: 7
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SelectScrollDownButton, {}, void 0, false, {
                    fileName: "[project]/src/components/ui/select.tsx",
                    lineNumber: 84,
                    columnNumber: 7
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/select.tsx",
            lineNumber: 65,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/components/ui/select.tsx",
        lineNumber: 64,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)));
SelectContent.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Content"].displayName;
const SelectLabel = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["forwardRef"](({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Label"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('px-2 py-1.5 text-[10px] font-medium uppercase tracking-wider text-muted-foreground', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/select.tsx",
        lineNumber: 94,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)));
SelectLabel.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Label"].displayName;
const SelectItem = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["forwardRef"](({ className, children, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Item"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('relative flex w-full cursor-pointer select-none items-center rounded-md py-1.5 pl-2 pr-8 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50', className),
        ...props,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ItemText"], {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "block truncate",
                    children: children
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/select.tsx",
                    lineNumber: 118,
                    columnNumber: 7
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/components/ui/select.tsx",
                lineNumber: 117,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "absolute right-2 flex h-3.5 w-3.5 items-center justify-center",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ItemIndicator"], {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                        className: "h-4 w-4"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/select.tsx",
                        lineNumber: 122,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/select.tsx",
                    lineNumber: 121,
                    columnNumber: 7
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/components/ui/select.tsx",
                lineNumber: 120,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/select.tsx",
        lineNumber: 109,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)));
SelectItem.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Item"].displayName;
const SelectSeparator = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["forwardRef"](({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Separator"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('-mx-1 my-1 h-px bg-border', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/select.tsx",
        lineNumber: 133,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)));
SelectSeparator.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Separator"].displayName;
;
}),
"[project]/src/components/LanguagePicker.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LanguagePicker",
    ()=>LanguagePicker
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$languages$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Languages$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/languages.js [app-ssr] (ecmascript) <export default as Languages>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/select.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2f$index$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/lib/i18n/index.tsx [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2f$types$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/i18n/types.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
function LanguagePicker({ className }) {
    const { locale, setLocale } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2f$index$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["useI18n"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Select"], {
        value: locale,
        onValueChange: (value)=>setLocale(value),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectTrigger"], {
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('h-9 w-[10.5rem] border-border bg-card/60 backdrop-blur', className),
                "aria-label": "Language",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "flex min-w-0 items-center gap-2",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$languages$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Languages$3e$__["Languages"], {
                            className: "h-3.5 w-3.5 shrink-0 text-muted-foreground"
                        }, void 0, false, {
                            fileName: "[project]/src/components/LanguagePicker.tsx",
                            lineNumber: 24,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectValue"], {}, void 0, false, {
                            fileName: "[project]/src/components/LanguagePicker.tsx",
                            lineNumber: 25,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/LanguagePicker.tsx",
                    lineNumber: 23,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/LanguagePicker.tsx",
                lineNumber: 19,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectContent"], {
                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2f$types$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LOCALES"].map((entry)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectItem"], {
                        value: entry.code,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "flex items-center gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    "aria-hidden": true,
                                    children: entry.flag
                                }, void 0, false, {
                                    fileName: "[project]/src/components/LanguagePicker.tsx",
                                    lineNumber: 33,
                                    columnNumber: 15
                                }, this),
                                entry.label
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/LanguagePicker.tsx",
                            lineNumber: 32,
                            columnNumber: 13
                        }, this)
                    }, entry.code, false, {
                        fileName: "[project]/src/components/LanguagePicker.tsx",
                        lineNumber: 31,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/LanguagePicker.tsx",
                lineNumber: 29,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/LanguagePicker.tsx",
        lineNumber: 18,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/components/ServerGate.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ServerGate",
    ()=>ServerGate
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.js [app-ssr] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/search.js [app-ssr] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$train$2d$front$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__TrainFront$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/train-front.js [app-ssr] (ecmascript) <export default as TrainFront>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/primitives.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$LanguagePicker$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/LanguagePicker.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2f$index$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/lib/i18n/index.tsx [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
;
;
const ALL_REGIONS = '__all__';
function ServerGate({ servers, isLoading, onSelect, accent }) {
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2f$index$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["useT"])();
    const [query, setQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [region, setRegion] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(ALL_REGIONS);
    const [entering, setEntering] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const regions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>[
            ...new Set(servers.map((s)=>s.region))
        ].sort(), [
        servers
    ]);
    const filtered = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        const q = query.trim().toLowerCase();
        return servers.filter((s)=>{
            if (region !== ALL_REGIONS && s.region !== region) return false;
            if (!q) return true;
            return s.name.toLowerCase().includes(q) || s.code.toLowerCase().includes(q) || s.region.toLowerCase().includes(q);
        });
    }, [
        servers,
        query,
        region
    ]);
    // Let the press animation land before the map mounts and steals the frame.
    const handleSelect = (code)=>{
        setEntering(code);
        window.setTimeout(()=>onSelect(code), 260);
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const onKey = (event)=>{
            if (event.key === 'Enter' && filtered.length === 1 && filtered[0]?.isActive) {
                handleSelect(filtered[0].code);
            }
        };
        window.addEventListener('keydown', onKey);
        return ()=>window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [
        filtered
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative flex min-h-dvh flex-col overflow-y-auto bg-background",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid-fade pointer-events-none fixed inset-0 opacity-60"
            }, void 0, false, {
                fileName: "[project]/src/components/ServerGate.tsx",
                lineNumber: 73,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pointer-events-none fixed left-1/2 top-0 h-[36rem] w-[52rem] -translate-x-1/2 opacity-[0.16] blur-[120px]",
                style: {
                    background: 'var(--accent-color, #38bdf8)'
                }
            }, void 0, false, {
                fileName: "[project]/src/components/ServerGate.tsx",
                lineNumber: 76,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative mx-auto flex w-full max-w-4xl flex-1 flex-col px-5 py-10 sm:py-16",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mb-6 flex justify-end",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$LanguagePicker$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LanguagePicker"], {}, void 0, false, {
                            fileName: "[project]/src/components/ServerGate.tsx",
                            lineNumber: 83,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/ServerGate.tsx",
                        lineNumber: 82,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                        initial: {
                            opacity: 0,
                            y: 16
                        },
                        animate: {
                            opacity: 1,
                            y: 0
                        },
                        transition: {
                            duration: 0.5,
                            ease: [
                                0.22,
                                1,
                                0.36,
                                1
                            ]
                        },
                        className: "flex flex-col items-center text-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "mb-5 grid h-14 w-14 place-items-center rounded-[1.25rem] shadow-lg",
                                style: {
                                    background: `linear-gradient(155deg, var(--accent-color, #38bdf8), color-mix(in srgb, var(--accent-color, #38bdf8) 60%, black))`
                                },
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$train$2d$front$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__TrainFront$3e$__["TrainFront"], {
                                    className: "h-7 w-7 text-black/80"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ServerGate.tsx",
                                    lineNumber: 98,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/ServerGate.tsx",
                                lineNumber: 92,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "text-balance text-3xl font-semibold tracking-tight sm:text-4xl",
                                children: t.gate.title
                            }, void 0, false, {
                                fileName: "[project]/src/components/ServerGate.tsx",
                                lineNumber: 101,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-3 max-w-md text-pretty text-sm leading-relaxed text-muted-foreground",
                                children: t.gate.subtitle
                            }, void 0, false, {
                                fileName: "[project]/src/components/ServerGate.tsx",
                                lineNumber: 104,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ServerGate.tsx",
                        lineNumber: 86,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                        initial: {
                            opacity: 0,
                            y: 16
                        },
                        animate: {
                            opacity: 1,
                            y: 0
                        },
                        transition: {
                            duration: 0.5,
                            delay: 0.08,
                            ease: [
                                0.22,
                                1,
                                0.36,
                                1
                            ]
                        },
                        className: "relative mt-8",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                                className: "pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ServerGate.tsx",
                                lineNumber: 115,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "search",
                                value: query,
                                onChange: (event)=>setQuery(event.target.value),
                                placeholder: t.gate.search,
                                autoFocus: true,
                                className: "h-11 w-full rounded-xl border border-border bg-card/60 pl-10 pr-4 text-sm outline-none backdrop-blur transition-colors placeholder:text-muted-foreground focus:border-ring/60"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ServerGate.tsx",
                                lineNumber: 116,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ServerGate.tsx",
                        lineNumber: 109,
                        columnNumber: 9
                    }, this),
                    regions.length > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                        initial: {
                            opacity: 0,
                            y: 12
                        },
                        animate: {
                            opacity: 1,
                            y: 0
                        },
                        transition: {
                            duration: 0.4,
                            delay: 0.14,
                            ease: [
                                0.22,
                                1,
                                0.36,
                                1
                            ]
                        },
                        className: "no-scrollbar mt-4 flex gap-1.5 overflow-x-auto pb-1",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(RegionPill, {
                                active: region === ALL_REGIONS,
                                onClick: ()=>setRegion(ALL_REGIONS),
                                label: t.gate.allRegions
                            }, void 0, false, {
                                fileName: "[project]/src/components/ServerGate.tsx",
                                lineNumber: 133,
                                columnNumber: 13
                            }, this),
                            regions.map((r)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(RegionPill, {
                                    active: region === r,
                                    onClick: ()=>setRegion(r),
                                    label: r.replace(/_/g, ' ')
                                }, r, false, {
                                    fileName: "[project]/src/components/ServerGate.tsx",
                                    lineNumber: 139,
                                    columnNumber: 15
                                }, this))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ServerGate.tsx",
                        lineNumber: 127,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-6 pb-10",
                        children: [
                            isLoading && servers.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(GateSkeleton, {
                                label: t.gate.loading
                            }, void 0, false, {
                                fileName: "[project]/src/components/ServerGate.tsx",
                                lineNumber: 150,
                                columnNumber: 49
                            }, this),
                            !isLoading && filtered.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "py-10 text-center text-sm text-muted-foreground",
                                children: t.gate.noResults
                            }, void 0, false, {
                                fileName: "[project]/src/components/ServerGate.tsx",
                                lineNumber: 153,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid gap-2 sm:grid-cols-2 lg:grid-cols-3",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                                    mode: "popLayout",
                                    initial: false,
                                    children: filtered.map((server, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                            layout: true,
                                            initial: {
                                                opacity: 0,
                                                y: 10
                                            },
                                            animate: {
                                                opacity: 1,
                                                y: 0
                                            },
                                            exit: {
                                                opacity: 0,
                                                scale: 0.96
                                            },
                                            transition: {
                                                duration: 0.25,
                                                delay: Math.min(index * 0.02, 0.2),
                                                ease: [
                                                    0.22,
                                                    1,
                                                    0.36,
                                                    1
                                                ]
                                            },
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ServerCard, {
                                                server: server,
                                                isEntering: entering === server.code,
                                                onSelect: ()=>handleSelect(server.code),
                                                onlineLabel: t.gate.online,
                                                offlineLabel: t.gate.offline,
                                                enterLabel: t.gate.enter,
                                                accent: accent
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ServerGate.tsx",
                                                lineNumber: 171,
                                                columnNumber: 19
                                            }, this)
                                        }, server.code, false, {
                                            fileName: "[project]/src/components/ServerGate.tsx",
                                            lineNumber: 159,
                                            columnNumber: 17
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ServerGate.tsx",
                                    lineNumber: 157,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/ServerGate.tsx",
                                lineNumber: 156,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ServerGate.tsx",
                        lineNumber: 149,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ServerGate.tsx",
                lineNumber: 81,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ServerGate.tsx",
        lineNumber: 72,
        columnNumber: 5
    }, this);
}
function RegionPill({ active, onClick, label }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "button",
        onClick: onClick,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('shrink-0 rounded-full border px-3 py-1.5 text-[11px] font-medium capitalize transition-colors', active ? 'border-ring/50 bg-white/[0.08] text-foreground' : 'border-border text-muted-foreground hover:bg-white/[0.04] hover:text-foreground'),
        children: label
    }, void 0, false, {
        fileName: "[project]/src/components/ServerGate.tsx",
        lineNumber: 200,
        columnNumber: 5
    }, this);
}
function ServerCard({ server, isEntering, onSelect, onlineLabel, offlineLabel, enterLabel, accent }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].button, {
        type: "button",
        disabled: !server.isActive,
        onClick: onSelect,
        whileHover: server.isActive ? {
            y: -2
        } : undefined,
        whileTap: server.isActive ? {
            scale: 0.985
        } : undefined,
        animate: isEntering ? {
            scale: 1.02,
            opacity: 0.85
        } : {
            scale: 1,
            opacity: 1
        },
        transition: {
            type: 'spring',
            stiffness: 400,
            damping: 30
        },
        "aria-label": `${server.name} — ${server.isActive ? onlineLabel : offlineLabel}`,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('group relative flex w-full items-center gap-3 overflow-hidden rounded-2xl border border-border bg-card/60 p-3.5 text-left backdrop-blur transition-colors', server.isActive ? 'hover:border-ring/50 hover:bg-card' : 'cursor-not-allowed opacity-45'),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('grid h-10 w-10 shrink-0 place-items-center rounded-xl text-[11px] font-bold uppercase tracking-wide', server.isActive ? 'text-foreground' : 'bg-white/[0.04] text-muted-foreground'),
                style: server.isActive ? {
                    background: `${accent}26`
                } : undefined,
                children: server.code
            }, void 0, false, {
                fileName: "[project]/src/components/ServerGate.tsx",
                lineNumber: 249,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "min-w-0 flex-1",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "block truncate text-sm font-medium",
                        children: server.name
                    }, void 0, false, {
                        fileName: "[project]/src/components/ServerGate.tsx",
                        lineNumber: 260,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "mt-0.5 flex items-center gap-1.5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('h-1.5 w-1.5 rounded-full', server.isActive ? 'animate-pulse bg-emerald-500 shadow-[0_0_6px_theme(colors.emerald.500)]' : 'bg-zinc-600')
                            }, void 0, false, {
                                fileName: "[project]/src/components/ServerGate.tsx",
                                lineNumber: 262,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-[11px] text-muted-foreground",
                                children: server.isActive ? onlineLabel : offlineLabel
                            }, void 0, false, {
                                fileName: "[project]/src/components/ServerGate.tsx",
                                lineNumber: 270,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ServerGate.tsx",
                        lineNumber: 261,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ServerGate.tsx",
                lineNumber: 259,
                columnNumber: 7
            }, this),
            server.isActive && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "flex shrink-0 items-center gap-1 text-[11px] font-medium text-muted-foreground opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100",
                children: [
                    enterLabel,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                        className: "h-3.5 w-3.5"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ServerGate.tsx",
                        lineNumber: 279,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ServerGate.tsx",
                lineNumber: 277,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ServerGate.tsx",
        lineNumber: 233,
        columnNumber: 5
    }, this);
}
function GateSkeleton({ label }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-col gap-3",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-center text-xs text-muted-foreground",
                children: label
            }, void 0, false, {
                fileName: "[project]/src/components/ServerGate.tsx",
                lineNumber: 289,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid gap-2 sm:grid-cols-2 lg:grid-cols-3",
                children: [
                    0,
                    1,
                    2,
                    3,
                    4,
                    5
                ].map((i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Skeleton"], {
                        className: "h-[4.3rem] w-full rounded-2xl"
                    }, i, false, {
                        fileName: "[project]/src/components/ServerGate.tsx",
                        lineNumber: 292,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/ServerGate.tsx",
                lineNumber: 290,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ServerGate.tsx",
        lineNumber: 288,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/components/SettingsMenu.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SettingsMenu",
    ()=>SettingsMenu
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/check.js [app-ssr] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$code$2d$xml$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Code2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/code-xml.js [app-ssr] (ecmascript) <export default as Code2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$moon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Moon$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/moon.js [app-ssr] (ecmascript) <export default as Moon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$palette$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Palette$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/palette.js [app-ssr] (ecmascript) <export default as Palette>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$settings$2d$2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Settings2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/settings-2.js [app-ssr] (ecmascript) <export default as Settings2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sun$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sun$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/sun.js [app-ssr] (ecmascript) <export default as Sun>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/primitives.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$LanguagePicker$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/LanguagePicker.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2f$index$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/lib/i18n/index.tsx [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$theme$2f$index$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/theme/index.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
;
;
;
function SettingsMenu() {
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2f$index$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["useT"])();
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const { mode, setMode, mapStyle, setMapStyle, accent, setAccent } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$theme$2f$index$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTheme"])();
    const mapLabels = {
        dark: t.settings.mapDark,
        light: t.settings.mapLight,
        voyager: t.settings.mapVoyager,
        terrain: t.settings.mapTerrain,
        satellite: t.settings.mapSatellite,
        openrailwaymap: t.settings.mapOpenRailwayMap
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                onClick: ()=>setOpen((v)=>!v),
                "aria-expanded": open,
                "aria-label": t.settings.title,
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('glass grid h-[38px] w-[38px] place-items-center rounded-xl transition-colors', open ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'),
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$settings$2d$2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Settings2$3e$__["Settings2"], {
                    className: "h-4 w-4"
                }, void 0, false, {
                    fileName: "[project]/src/components/SettingsMenu.tsx",
                    lineNumber: 51,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/SettingsMenu.tsx",
                lineNumber: 41,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                children: open && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "fixed inset-0 z-[1450]",
                            onClick: ()=>setOpen(false)
                        }, void 0, false, {
                            fileName: "[project]/src/components/SettingsMenu.tsx",
                            lineNumber: 58,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                            initial: {
                                opacity: 0,
                                y: -8,
                                scale: 0.97
                            },
                            animate: {
                                opacity: 1,
                                y: 0,
                                scale: 1
                            },
                            exit: {
                                opacity: 0,
                                y: -8,
                                scale: 0.97
                            },
                            transition: {
                                duration: 0.18,
                                ease: [
                                    0.22,
                                    1,
                                    0.36,
                                    1
                                ]
                            },
                            className: "glass absolute right-0 top-[calc(100%+8px)] z-[1500] w-[17rem] rounded-xl p-3.5 shadow-2xl",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                    label: t.settings.appearance,
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "grid grid-cols-2 gap-1.5",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ModeButton, {
                                                active: mode === 'light',
                                                onClick: ()=>setMode('light'),
                                                icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sun$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sun$3e$__["Sun"], {
                                                    className: "h-3.5 w-3.5"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/SettingsMenu.tsx",
                                                    lineNumber: 72,
                                                    columnNumber: 27
                                                }, this),
                                                label: t.settings.light
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/SettingsMenu.tsx",
                                                lineNumber: 69,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ModeButton, {
                                                active: mode === 'dark',
                                                onClick: ()=>setMode('dark'),
                                                icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$moon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Moon$3e$__["Moon"], {
                                                    className: "h-3.5 w-3.5"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/SettingsMenu.tsx",
                                                    lineNumber: 78,
                                                    columnNumber: 27
                                                }, this),
                                                label: t.settings.dark
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/SettingsMenu.tsx",
                                                lineNumber: 75,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/SettingsMenu.tsx",
                                        lineNumber: 68,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/SettingsMenu.tsx",
                                    lineNumber: 67,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Separator"], {
                                    className: "my-3"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/SettingsMenu.tsx",
                                    lineNumber: 84,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                    label: t.settings.mapStyle,
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "grid grid-cols-2 gap-1.5",
                                        children: Object.keys(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$theme$2f$index$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MAP_STYLES"]).map((id)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>setMapStyle(id),
                                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('flex items-center gap-2 rounded-lg border px-2.5 py-2 text-xs transition-colors', mapStyle === id ? 'border-ring/50 bg-white/[0.07] text-foreground' : 'border-border text-muted-foreground hover:bg-white/[0.04]'),
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "h-3.5 w-3.5 shrink-0 rounded border border-white/15",
                                                        style: {
                                                            background: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$theme$2f$index$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MAP_STYLES"][id].background
                                                        }
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/SettingsMenu.tsx",
                                                        lineNumber: 100,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "truncate",
                                                        children: mapLabels[id]
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/SettingsMenu.tsx",
                                                        lineNumber: 104,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, id, true, {
                                                fileName: "[project]/src/components/SettingsMenu.tsx",
                                                lineNumber: 89,
                                                columnNumber: 21
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/SettingsMenu.tsx",
                                        lineNumber: 87,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/SettingsMenu.tsx",
                                    lineNumber: 86,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Separator"], {
                                    className: "my-3"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/SettingsMenu.tsx",
                                    lineNumber: 110,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                    label: t.settings.accent,
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-1.5",
                                        children: [
                                            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$theme$2f$index$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ACCENT_PRESETS"].map((preset)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    onClick: ()=>setAccent(preset.hex),
                                                    "aria-label": preset.id,
                                                    className: "grid h-7 w-7 place-items-center rounded-full border border-white/15 transition-transform hover:scale-110",
                                                    style: {
                                                        background: preset.hex
                                                    },
                                                    children: accent.toLowerCase() === preset.hex.toLowerCase() && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                                        className: "h-3.5 w-3.5 text-black/70"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/SettingsMenu.tsx",
                                                        lineNumber: 124,
                                                        columnNumber: 25
                                                    }, this)
                                                }, preset.id, false, {
                                                    fileName: "[project]/src/components/SettingsMenu.tsx",
                                                    lineNumber: 115,
                                                    columnNumber: 21
                                                }, this)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                className: "relative grid h-7 w-7 cursor-pointer place-items-center rounded-full border border-dashed border-white/25 text-muted-foreground transition-colors hover:text-foreground",
                                                title: t.settings.accent,
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$palette$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Palette$3e$__["Palette"], {
                                                        className: "h-3.5 w-3.5"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/SettingsMenu.tsx",
                                                        lineNumber: 135,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        type: "color",
                                                        value: accent,
                                                        onChange: (event)=>setAccent(event.target.value),
                                                        className: "absolute inset-0 cursor-pointer opacity-0"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/SettingsMenu.tsx",
                                                        lineNumber: 136,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/SettingsMenu.tsx",
                                                lineNumber: 131,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/SettingsMenu.tsx",
                                        lineNumber: 113,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/SettingsMenu.tsx",
                                    lineNumber: 112,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Separator"], {
                                    className: "my-3"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/SettingsMenu.tsx",
                                    lineNumber: 146,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                    label: t.settings.language,
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$LanguagePicker$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LanguagePicker"], {
                                        className: "w-full"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/SettingsMenu.tsx",
                                        lineNumber: 149,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/SettingsMenu.tsx",
                                    lineNumber: 148,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SourceCodeLink, {}, void 0, false, {
                                    fileName: "[project]/src/components/SettingsMenu.tsx",
                                    lineNumber: 152,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-3 text-center text-[10px] text-muted-foreground/60",
                                    children: [
                                        t.settings.madeBy,
                                        " ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "font-medium text-muted-foreground",
                                            children: "Krix"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/SettingsMenu.tsx",
                                            lineNumber: 155,
                                            columnNumber: 37
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/SettingsMenu.tsx",
                                    lineNumber: 154,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/SettingsMenu.tsx",
                            lineNumber: 60,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true)
            }, void 0, false, {
                fileName: "[project]/src/components/SettingsMenu.tsx",
                lineNumber: 54,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/SettingsMenu.tsx",
        lineNumber: 40,
        columnNumber: 5
    }, this);
}
/**
 * AGPL-3.0 section 13 requires offering this exact version's source to anyone
 * using it over a network. `NEXT_PUBLIC_SOURCE_URL` is inlined at build time —
 * set it to your fork's repository URL before deploying. Renders nothing when
 * unset, so a misconfigured deployment is silent rather than showing a wrong
 * link, but it does mean deploying without setting it leaves the obligation
 * unmet.
 */ function SourceCodeLink() {
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2f$index$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["useT"])();
    const url = process.env.NEXT_PUBLIC_SOURCE_URL;
    if (!url) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
        href: url,
        target: "_blank",
        rel: "noopener noreferrer",
        className: "flex items-center gap-1.5 rounded-lg border border-border px-2.5 py-2 text-xs text-muted-foreground transition-colors hover:bg-white/[0.04] hover:text-foreground",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$code$2d$xml$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Code2$3e$__["Code2"], {
                className: "h-3.5 w-3.5"
            }, void 0, false, {
                fileName: "[project]/src/components/SettingsMenu.tsx",
                lineNumber: 185,
                columnNumber: 7
            }, this),
            t.settings.sourceCode
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/SettingsMenu.tsx",
        lineNumber: 179,
        columnNumber: 5
    }, this);
}
function Field({ label, children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-col gap-2",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "text-[10px] font-medium uppercase tracking-wider text-muted-foreground",
                children: label
            }, void 0, false, {
                fileName: "[project]/src/components/SettingsMenu.tsx",
                lineNumber: 194,
                columnNumber: 7
            }, this),
            children
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/SettingsMenu.tsx",
        lineNumber: 193,
        columnNumber: 5
    }, this);
}
function ModeButton({ active, onClick, icon, label }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "button",
        onClick: onClick,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('flex items-center justify-center gap-1.5 rounded-lg border px-2.5 py-2 text-xs transition-colors', active ? 'border-ring/50 bg-white/[0.07] text-foreground' : 'border-border text-muted-foreground hover:bg-white/[0.04]'),
        children: [
            icon,
            label
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/SettingsMenu.tsx",
        lineNumber: 214,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/components/TrainSearch.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "TrainSearch",
    ()=>TrainSearch
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bot$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Bot$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/bot.js [app-ssr] (ecmascript) <export default as Bot>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/search.js [app-ssr] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/user.js [app-ssr] (ecmascript) <export default as User>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2f$index$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/lib/i18n/index.tsx [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
function TrainSearch({ trains, profiles, onSelect }) {
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2f$index$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["useT"])();
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [query, setQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const inputRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const results = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        const q = query.trim().toLowerCase();
        if (!q) return [];
        return trains.filter((tr)=>tr.number.toLowerCase().includes(q)).slice(0, 40);
    }, [
        trains,
        query
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (open) {
            // Let the popover mount before stealing focus.
            const id = window.setTimeout(()=>inputRef.current?.focus(), 10);
            return ()=>window.clearTimeout(id);
        }
        setQuery('');
        return undefined;
    }, [
        open
    ]);
    const handlePick = (train)=>{
        onSelect(train);
        setOpen(false);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                onClick: ()=>setOpen((v)=>!v),
                "aria-expanded": open,
                "aria-label": t.search.title,
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('glass grid h-[38px] w-[38px] place-items-center rounded-xl transition-colors', open ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'),
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                    className: "h-4 w-4"
                }, void 0, false, {
                    fileName: "[project]/src/components/TrainSearch.tsx",
                    lineNumber: 61,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/TrainSearch.tsx",
                lineNumber: 51,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                children: open && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "fixed inset-0 z-[1450]",
                            onClick: ()=>setOpen(false)
                        }, void 0, false, {
                            fileName: "[project]/src/components/TrainSearch.tsx",
                            lineNumber: 67,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                            initial: {
                                opacity: 0,
                                y: -8,
                                scale: 0.97
                            },
                            animate: {
                                opacity: 1,
                                y: 0,
                                scale: 1
                            },
                            exit: {
                                opacity: 0,
                                y: -8,
                                scale: 0.97
                            },
                            transition: {
                                duration: 0.18,
                                ease: [
                                    0.22,
                                    1,
                                    0.36,
                                    1
                                ]
                            },
                            className: "glass absolute left-0 top-[calc(100%+8px)] z-[1500] w-[min(22rem,calc(100vw-2rem))] rounded-xl p-3 shadow-2xl",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "relative",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                                            className: "pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/TrainSearch.tsx",
                                            lineNumber: 77,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            ref: inputRef,
                                            type: "search",
                                            inputMode: "numeric",
                                            value: query,
                                            onChange: (event)=>setQuery(event.target.value),
                                            placeholder: t.search.placeholder,
                                            className: "h-9 w-full rounded-lg border border-border bg-secondary/40 pl-8 pr-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-ring/60"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/TrainSearch.tsx",
                                            lineNumber: 78,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/TrainSearch.tsx",
                                    lineNumber: 76,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-2 max-h-[min(24rem,60vh)] overflow-y-auto",
                                    children: [
                                        query.trim() === '' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "px-1 py-4 text-center text-xs text-muted-foreground",
                                            children: t.search.hint
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/TrainSearch.tsx",
                                            lineNumber: 91,
                                            columnNumber: 19
                                        }, this),
                                        query.trim() !== '' && results.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "px-1 py-4 text-center text-xs text-muted-foreground",
                                            children: t.search.noResults
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/TrainSearch.tsx",
                                            lineNumber: 94,
                                            columnNumber: 19
                                        }, this),
                                        results.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                            className: "flex flex-col gap-1",
                                            children: results.map((train)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TrainResult, {
                                                        train: train,
                                                        driverName: train.driverSteamId ? profiles.get(train.driverSteamId)?.name : undefined,
                                                        botLabel: t.header.bots,
                                                        onSelect: ()=>handlePick(train)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/TrainSearch.tsx",
                                                        lineNumber: 101,
                                                        columnNumber: 25
                                                    }, this)
                                                }, train.id, false, {
                                                    fileName: "[project]/src/components/TrainSearch.tsx",
                                                    lineNumber: 100,
                                                    columnNumber: 23
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/TrainSearch.tsx",
                                            lineNumber: 98,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/TrainSearch.tsx",
                                    lineNumber: 89,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/TrainSearch.tsx",
                            lineNumber: 69,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true)
            }, void 0, false, {
                fileName: "[project]/src/components/TrainSearch.tsx",
                lineNumber: 64,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/TrainSearch.tsx",
        lineNumber: 50,
        columnNumber: 5
    }, this);
}
function TrainResult({ train, driverName, botLabel, onSelect }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "button",
        onClick: onSelect,
        className: "flex w-full items-center gap-2.5 rounded-lg px-2 py-2 text-left transition-colors hover:bg-white/[0.05]",
        children: [
            train.isPlayer ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__["User"], {
                className: "h-3.5 w-3.5 shrink-0 text-sky-400"
            }, void 0, false, {
                fileName: "[project]/src/components/TrainSearch.tsx",
                lineNumber: 140,
                columnNumber: 9
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bot$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Bot$3e$__["Bot"], {
                className: "h-3.5 w-3.5 shrink-0 text-muted-foreground"
            }, void 0, false, {
                fileName: "[project]/src/components/TrainSearch.tsx",
                lineNumber: 142,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "min-w-0 flex-1",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "flex items-center gap-1.5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "tabular shrink-0 text-xs font-semibold",
                                children: train.number
                            }, void 0, false, {
                                fileName: "[project]/src/components/TrainSearch.tsx",
                                lineNumber: 147,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "truncate text-[11px] text-muted-foreground",
                                children: train.isPlayer ? driverName ?? '···' : botLabel
                            }, void 0, false, {
                                fileName: "[project]/src/components/TrainSearch.tsx",
                                lineNumber: 148,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/TrainSearch.tsx",
                        lineNumber: 146,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "block truncate text-[11px] text-muted-foreground",
                        children: [
                            train.startStation,
                            " → ",
                            train.endStation
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/TrainSearch.tsx",
                        lineNumber: 152,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/TrainSearch.tsx",
                lineNumber: 145,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "tabular shrink-0 text-[11px] text-muted-foreground",
                children: [
                    Math.round(train.velocity),
                    " km/h"
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/TrainSearch.tsx",
                lineNumber: 157,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/TrainSearch.tsx",
        lineNumber: 134,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/components/ui/switch.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Switch",
    ()=>Switch
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$switch$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@radix-ui/react-switch/dist/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
const Switch = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["forwardRef"](({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$switch$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Root"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border border-transparent transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input', className),
        ...props,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$switch$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Thumb"], {
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('pointer-events-none block h-4 w-4 rounded-full bg-background shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-4 data-[state=unchecked]:translate-x-0.5')
        }, void 0, false, {
            fileName: "[project]/src/components/ui/switch.tsx",
            lineNumber: 19,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/components/ui/switch.tsx",
        lineNumber: 11,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)));
Switch.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$switch$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Root"].displayName;
;
}),
"[project]/src/components/MapChrome.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ErrorBanner",
    ()=>ErrorBanner,
    "LayersMenu",
    ()=>LayersMenu,
    "StatsBar",
    ()=>StatsBar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bot$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Bot$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/bot.js [app-ssr] (ecmascript) <export default as Bot>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/layers.js [app-ssr] (ecmascript) <export default as Layers>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pinned$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPinned$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/map-pinned.js [app-ssr] (ecmascript) <export default as MapPinned>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$radio$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Radio$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/radio.js [app-ssr] (ecmascript) <export default as Radio>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$radio$2d$tower$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__RadioTower$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/radio-tower.js [app-ssr] (ecmascript) <export default as RadioTower>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$train$2d$front$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__TrainFront$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/train-front.js [app-ssr] (ecmascript) <export default as TrainFront>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/users.js [app-ssr] (ecmascript) <export default as Users>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/primitives.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$switch$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/switch.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2f$index$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/lib/i18n/index.tsx [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
;
;
function LayersMenu({ layers, onChange }) {
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2f$index$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["useT"])();
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const activeCount = Object.values(layers).filter(Boolean).length;
    const simrailItems = [
        {
            key: 'stations',
            label: t.layers.stations,
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$radio$2d$tower$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__RadioTower$3e$__["RadioTower"], {
                className: "h-3.5 w-3.5"
            }, void 0, false, {
                fileName: "[project]/src/components/MapChrome.tsx",
                lineNumber: 46,
                columnNumber: 56
            }, this)
        },
        {
            key: 'bots',
            label: t.layers.bots,
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bot$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Bot$3e$__["Bot"], {
                className: "h-3.5 w-3.5"
            }, void 0, false, {
                fileName: "[project]/src/components/MapChrome.tsx",
                lineNumber: 47,
                columnNumber: 48
            }, this)
        },
        {
            key: 'nonPlayableStations',
            label: t.layers.nonPlayableStations,
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pinned$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPinned$3e$__["MapPinned"], {
                className: "h-3.5 w-3.5"
            }, void 0, false, {
                fileName: "[project]/src/components/MapChrome.tsx",
                lineNumber: 51,
                columnNumber: 13
            }, this)
        },
        {
            key: 'remoteStations',
            label: t.layers.remoteStations,
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$radio$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Radio$3e$__["Radio"], {
                className: "h-3.5 w-3.5"
            }, void 0, false, {
                fileName: "[project]/src/components/MapChrome.tsx",
                lineNumber: 56,
                columnNumber: 13
            }, this)
        }
    ];
    const osmItems = [
        {
            key: 'railwaySignals',
            label: t.layers.railwaySignals
        },
        {
            key: 'railwaySpeed',
            label: t.layers.railwaySpeed
        }
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                onClick: ()=>setOpen((v)=>!v),
                "aria-expanded": open,
                "aria-label": t.layers.menuTitle,
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('glass flex h-[38px] items-center gap-1.5 rounded-xl px-3 text-xs font-medium transition-colors', open ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__["Layers"], {
                        className: "h-4 w-4"
                    }, void 0, false, {
                        fileName: "[project]/src/components/MapChrome.tsx",
                        lineNumber: 77,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "hidden sm:inline",
                        children: t.layers.menuTitle
                    }, void 0, false, {
                        fileName: "[project]/src/components/MapChrome.tsx",
                        lineNumber: 78,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "tabular grid h-4 min-w-4 place-items-center rounded-full bg-foreground/10 px-1 text-[10px]",
                        children: activeCount
                    }, void 0, false, {
                        fileName: "[project]/src/components/MapChrome.tsx",
                        lineNumber: 79,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/MapChrome.tsx",
                lineNumber: 67,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                children: open && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "fixed inset-0 z-[1450]",
                            onClick: ()=>setOpen(false)
                        }, void 0, false, {
                            fileName: "[project]/src/components/MapChrome.tsx",
                            lineNumber: 87,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                            initial: {
                                opacity: 0,
                                y: -8,
                                scale: 0.97
                            },
                            animate: {
                                opacity: 1,
                                y: 0,
                                scale: 1
                            },
                            exit: {
                                opacity: 0,
                                y: -8,
                                scale: 0.97
                            },
                            transition: {
                                duration: 0.18,
                                ease: [
                                    0.22,
                                    1,
                                    0.36,
                                    1
                                ]
                            },
                            className: "glass absolute right-0 top-[calc(100%+8px)] z-[1500] w-[16rem] rounded-xl p-3.5 shadow-2xl",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mb-2 text-[10px] font-medium uppercase tracking-wider text-muted-foreground",
                                    children: "SimRail"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/MapChrome.tsx",
                                    lineNumber: 96,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-col gap-0.5",
                                    children: simrailItems.map(({ key, label, icon })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            className: "flex cursor-pointer items-center gap-2.5 rounded-lg px-1.5 py-1.5 text-sm transition-colors hover:bg-white/[0.04]",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-muted-foreground",
                                                    children: icon
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/MapChrome.tsx",
                                                    lineNumber: 105,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "flex-1",
                                                    children: label
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/MapChrome.tsx",
                                                    lineNumber: 106,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$switch$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Switch"], {
                                                    checked: layers[key],
                                                    onCheckedChange: (checked)=>onChange({
                                                            ...layers,
                                                            [key]: checked
                                                        })
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/MapChrome.tsx",
                                                    lineNumber: 107,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, key, true, {
                                            fileName: "[project]/src/components/MapChrome.tsx",
                                            lineNumber: 101,
                                            columnNumber: 19
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/MapChrome.tsx",
                                    lineNumber: 99,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Separator"], {
                                    className: "my-3"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/MapChrome.tsx",
                                    lineNumber: 115,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mb-1 text-[10px] font-medium uppercase tracking-wider text-muted-foreground",
                                    children: "OpenRailwayMap"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/MapChrome.tsx",
                                    lineNumber: 117,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mb-2 text-[10px] leading-relaxed text-muted-foreground/70",
                                    children: t.layers.osmCaveat
                                }, void 0, false, {
                                    fileName: "[project]/src/components/MapChrome.tsx",
                                    lineNumber: 120,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-col gap-0.5",
                                    children: osmItems.map(({ key, label })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            className: "flex cursor-pointer items-center gap-2.5 rounded-lg px-1.5 py-1.5 text-sm transition-colors hover:bg-white/[0.04]",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "flex-1",
                                                    children: label
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/MapChrome.tsx",
                                                    lineNumber: 129,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$switch$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Switch"], {
                                                    checked: layers[key],
                                                    onCheckedChange: (checked)=>onChange({
                                                            ...layers,
                                                            [key]: checked
                                                        })
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/MapChrome.tsx",
                                                    lineNumber: 130,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, key, true, {
                                            fileName: "[project]/src/components/MapChrome.tsx",
                                            lineNumber: 125,
                                            columnNumber: 19
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/MapChrome.tsx",
                                    lineNumber: 123,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/MapChrome.tsx",
                            lineNumber: 89,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true)
            }, void 0, false, {
                fileName: "[project]/src/components/MapChrome.tsx",
                lineNumber: 84,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/MapChrome.tsx",
        lineNumber: 66,
        columnNumber: 5
    }, this);
}
function StatsBar({ playerTrains, botTrains, playerStations, totalStations, getGameTime }) {
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2f$index$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["useT"])();
    const [clock, setClock] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('—');
    // Ticks locally between polls so the clock never looks frozen.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const update = ()=>setClock((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatTime"])(getGameTime()));
        update();
        const id = setInterval(update, 1_000);
        return ()=>clearInterval(id);
    }, [
        getGameTime
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "glass flex items-center gap-3 rounded-xl px-3 py-2 text-xs",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Stat, {
                icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"], {
                    className: "h-3.5 w-3.5 text-sky-500"
                }, void 0, false, {
                    fileName: "[project]/src/components/MapChrome.tsx",
                    lineNumber: 176,
                    columnNumber: 15
                }, this),
                value: playerTrains,
                label: t.header.drivers
            }, void 0, false, {
                fileName: "[project]/src/components/MapChrome.tsx",
                lineNumber: 175,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Separator"], {
                orientation: "vertical",
                className: "h-4"
            }, void 0, false, {
                fileName: "[project]/src/components/MapChrome.tsx",
                lineNumber: 180,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Stat, {
                icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$train$2d$front$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__TrainFront$3e$__["TrainFront"], {
                    className: "h-3.5 w-3.5 text-muted-foreground"
                }, void 0, false, {
                    fileName: "[project]/src/components/MapChrome.tsx",
                    lineNumber: 182,
                    columnNumber: 15
                }, this),
                value: botTrains,
                label: t.header.bots
            }, void 0, false, {
                fileName: "[project]/src/components/MapChrome.tsx",
                lineNumber: 181,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Separator"], {
                orientation: "vertical",
                className: "h-4"
            }, void 0, false, {
                fileName: "[project]/src/components/MapChrome.tsx",
                lineNumber: 186,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Stat, {
                icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$radio$2d$tower$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__RadioTower$3e$__["RadioTower"], {
                    className: "h-3.5 w-3.5 text-amber-500"
                }, void 0, false, {
                    fileName: "[project]/src/components/MapChrome.tsx",
                    lineNumber: 188,
                    columnNumber: 15
                }, this),
                value: `${playerStations}/${totalStations}`,
                label: t.header.boxes
            }, void 0, false, {
                fileName: "[project]/src/components/MapChrome.tsx",
                lineNumber: 187,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Separator"], {
                orientation: "vertical",
                className: "h-4"
            }, void 0, false, {
                fileName: "[project]/src/components/MapChrome.tsx",
                lineNumber: 192,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "tabular flex items-center gap-1.5 font-medium",
                title: t.header.gameTime,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500"
                    }, void 0, false, {
                        fileName: "[project]/src/components/MapChrome.tsx",
                        lineNumber: 194,
                        columnNumber: 9
                    }, this),
                    clock
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/MapChrome.tsx",
                lineNumber: 193,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/MapChrome.tsx",
        lineNumber: 174,
        columnNumber: 5
    }, this);
}
function Stat({ icon, value, label }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "flex items-center gap-1.5",
        children: [
            icon,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "tabular relative inline-block min-w-[1.25rem] font-semibold",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                    mode: "popLayout",
                    initial: false,
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].span, {
                        initial: {
                            opacity: 0,
                            y: -5
                        },
                        animate: {
                            opacity: 1,
                            y: 0
                        },
                        exit: {
                            opacity: 0,
                            y: 5
                        },
                        transition: {
                            duration: 0.18,
                            ease: [
                                0.22,
                                1,
                                0.36,
                                1
                            ]
                        },
                        className: "inline-block",
                        children: value
                    }, String(value), false, {
                        fileName: "[project]/src/components/MapChrome.tsx",
                        lineNumber: 218,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/MapChrome.tsx",
                    lineNumber: 217,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/MapChrome.tsx",
                lineNumber: 216,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "hidden text-muted-foreground xl:inline",
                children: label
            }, void 0, false, {
                fileName: "[project]/src/components/MapChrome.tsx",
                lineNumber: 230,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/MapChrome.tsx",
        lineNumber: 211,
        columnNumber: 5
    }, this);
}
function ErrorBanner({ error }) {
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2f$index$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["useT"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AnimatePresence"], {
        children: Boolean(error) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
            initial: {
                opacity: 0,
                y: -12
            },
            animate: {
                opacity: 1,
                y: 0
            },
            exit: {
                opacity: 0,
                y: -12
            },
            transition: {
                type: 'spring',
                stiffness: 380,
                damping: 30
            },
            className: "pointer-events-auto",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Badge"], {
                variant: "danger",
                className: "gap-1.5 px-3 py-1.5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "h-1.5 w-1.5 rounded-full bg-red-400"
                    }, void 0, false, {
                        fileName: "[project]/src/components/MapChrome.tsx",
                        lineNumber: 253,
                        columnNumber: 13
                    }, this),
                    t.common.connectionLost
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/MapChrome.tsx",
                lineNumber: 252,
                columnNumber: 11
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/MapChrome.tsx",
            lineNumber: 245,
            columnNumber: 9
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/MapChrome.tsx",
        lineNumber: 243,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/components/ui/panel.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PanelDescription",
    ()=>PanelDescription,
    "PanelHeader",
    ()=>PanelHeader,
    "PanelTitle",
    ()=>PanelTitle,
    "SidePanel",
    ()=>SidePanel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
function SidePanel({ open, onClose, children, label }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AnimatePresence"], {
        children: open && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].aside, {
            initial: {
                width: 0,
                opacity: 0
            },
            animate: {
                width: 'var(--panel-width)',
                opacity: 1
            },
            exit: {
                width: 0,
                opacity: 0
            },
            transition: {
                duration: 0.32,
                ease: [
                    0.22,
                    1,
                    0.36,
                    1
                ]
            },
            className: "relative h-full shrink-0 overflow-hidden border-l border-border bg-card",
            style: {
                ['--panel-width']: 'min(27rem, 100vw)'
            },
            "aria-label": label,
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex h-full w-[min(27rem,100vw)] flex-col",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: onClose,
                        "aria-label": "Close",
                        className: "absolute right-4 top-4 z-10 rounded-md p-1.5 text-muted-foreground opacity-70 transition-all hover:bg-accent hover:opacity-100 focus:outline-none focus:ring-1 focus:ring-ring",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                            className: "h-4 w-4"
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/panel.tsx",
                            lineNumber: 50,
                            columnNumber: 15
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/panel.tsx",
                        lineNumber: 44,
                        columnNumber: 13
                    }, this),
                    children
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/panel.tsx",
                lineNumber: 43,
                columnNumber: 11
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/ui/panel.tsx",
            lineNumber: 34,
            columnNumber: 9
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/ui/panel.tsx",
        lineNumber: 32,
        columnNumber: 5
    }, this);
}
function PanelHeader({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('flex flex-col space-y-1.5', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/panel.tsx",
        lineNumber: 61,
        columnNumber: 10
    }, this);
}
function PanelTitle({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('text-lg font-semibold tracking-tight text-foreground', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/panel.tsx",
        lineNumber: 66,
        columnNumber: 5
    }, this);
}
function PanelDescription({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('text-sm text-muted-foreground', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/panel.tsx",
        lineNumber: 74,
        columnNumber: 10
    }, this);
}
}),
"[project]/src/components/ui/button.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Button",
    ()=>Button,
    "buttonVariants",
    ()=>buttonVariants
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slot$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@radix-ui/react-slot/dist/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/class-variance-authority/dist/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-ssr] (ecmascript)");
;
;
;
;
;
const buttonVariants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cva"])('inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 active:scale-[0.98]', {
    variants: {
        variant: {
            default: 'bg-primary text-primary-foreground hover:bg-primary/90',
            destructive: 'bg-destructive text-destructive-foreground hover:bg-destructive/90',
            outline: 'border border-input bg-transparent hover:bg-accent hover:text-accent-foreground',
            secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
            ghost: 'hover:bg-accent hover:text-accent-foreground',
            link: 'text-primary underline-offset-4 hover:underline'
        },
        size: {
            default: 'h-9 px-4 py-2',
            sm: 'h-8 rounded-md px-3 text-xs',
            lg: 'h-10 rounded-md px-8',
            icon: 'h-9 w-9',
            'icon-sm': 'h-8 w-8'
        }
    },
    defaultVariants: {
        variant: 'default',
        size: 'default'
    }
});
const Button = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["forwardRef"](({ className, variant, size, asChild = false, ...props }, ref)=>{
    const Comp = asChild ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slot$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Slot"] : 'button';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Comp, {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])(buttonVariants({
            variant,
            size,
            className
        })),
        ref: ref,
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/button.tsx",
        lineNumber: 40,
        columnNumber: 7
    }, ("TURBOPACK compile-time value", void 0));
});
Button.displayName = 'Button';
;
}),
"[project]/src/lib/simrail/geo.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GAME_AREA_BOUNDS",
    ()=>GAME_AREA_BOUNDS,
    "MAP_DEFAULT_CENTER",
    ()=>MAP_DEFAULT_CENTER,
    "MAP_DEFAULT_ZOOM",
    ()=>MAP_DEFAULT_ZOOM,
    "bearingDegrees",
    ()=>bearingDegrees,
    "distanceMeters",
    ()=>distanceMeters,
    "isValidPosition",
    ()=>isValidPosition,
    "lerpBearing",
    ()=>lerpBearing,
    "lerpLatLng",
    ()=>lerpLatLng,
    "projectPoint",
    ()=>projectPoint
]);
const EARTH_RADIUS_M = 6_371_008.8;
const toRad = (deg)=>deg * Math.PI / 180;
const toDeg = (rad)=>rad * 180 / Math.PI;
function distanceMeters(a, b) {
    const dLat = toRad(b.lat - a.lat);
    const dLng = toRad(b.lng - a.lng);
    const lat1 = toRad(a.lat);
    const lat2 = toRad(b.lat);
    const h = Math.sin(dLat / 2) ** 2 + Math.sin(dLng / 2) ** 2 * Math.cos(lat1) * Math.cos(lat2);
    return 2 * EARTH_RADIUS_M * Math.asin(Math.sqrt(h));
}
function bearingDegrees(a, b) {
    const lat1 = toRad(a.lat);
    const lat2 = toRad(b.lat);
    const dLng = toRad(b.lng - a.lng);
    const y = Math.sin(dLng) * Math.cos(lat2);
    const x = Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLng);
    return (toDeg(Math.atan2(y, x)) + 360) % 360;
}
function projectPoint(origin, bearing, distance) {
    const angular = distance / EARTH_RADIUS_M;
    const brg = toRad(bearing);
    const lat1 = toRad(origin.lat);
    const lng1 = toRad(origin.lng);
    const lat2 = Math.asin(Math.sin(lat1) * Math.cos(angular) + Math.cos(lat1) * Math.sin(angular) * Math.cos(brg));
    const lng2 = lng1 + Math.atan2(Math.sin(brg) * Math.sin(angular) * Math.cos(lat1), Math.cos(angular) - Math.sin(lat1) * Math.sin(lat2));
    return {
        lat: toDeg(lat2),
        lng: (toDeg(lng2) + 540) % 360 - 180
    };
}
function lerpBearing(from, to, t) {
    const delta = (to - from + 540) % 360 - 180;
    return (from + delta * t + 360) % 360;
}
function lerpLatLng(from, to, t) {
    return {
        lat: from.lat + (to.lat - from.lat) * t,
        lng: from.lng + (to.lng - from.lng) * t
    };
}
function isValidPosition(p) {
    return !!p && Number.isFinite(p.lat) && Number.isFinite(p.lng) && Math.abs(p.lat) > 0.0001 && Math.abs(p.lng) > 0.0001 && Math.abs(p.lat) <= 90 && Math.abs(p.lng) <= 180;
}
const MAP_DEFAULT_CENTER = {
    lat: 51.63,
    lng: 20.3
};
const MAP_DEFAULT_ZOOM = 9;
const GAME_AREA_BOUNDS = [
    {
        lat: 48.8,
        lng: 13.8
    },
    {
        lat: 55.0,
        lng: 24.7
    }
];
}),
"[project]/src/lib/simrail/data/signals.json.[json].cjs [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {

module.exports = JSON.parse("[{\"Name\":\"Dra_D\",\"Latitude\":50.27973175048828,\"Longitude\":19.27790641784668},{\"Name\":\"St_P\",\"Latitude\":51.641456604003906,\"Longitude\":20.4041805267334},{\"Name\":\"SPł1_K\",\"Latitude\":50.27174758911133,\"Longitude\":19.12295913696289},{\"Name\":\"l137_ktc_y\",\"Latitude\":50.266414642333984,\"Longitude\":18.981029510498047},{\"Name\":\"SDn_A\",\"Latitude\":50.266082763671875,\"Longitude\":19.188364028930664},{\"Name\":\"L8_2699\",\"Latitude\":50.41582489013672,\"Longitude\":19.993202209472656},{\"Name\":\"L1_135S\",\"Latitude\":52.17805862426758,\"Longitude\":20.828556060791016},{\"Name\":\"L138_266\",\"Latitude\":50.25973892211914,\"Longitude\":19.10637092590332},{\"Name\":\"GW_M\",\"Latitude\":50.584571838378906,\"Longitude\":19.466041564941406},{\"Name\":\"KO_M3\",\"Latitude\":50.257591247558594,\"Longitude\":19.019262313842773},{\"Name\":\"My_A\",\"Latitude\":50.569950103759766,\"Longitude\":19.34427261352539},{\"Name\":\"MW_W\",\"Latitude\":50.25436019897461,\"Longitude\":19.12015724182129},{\"Name\":\"fake12\",\"Latitude\":52.25670623779297,\"Longitude\":21.080503463745117},{\"Name\":\"L4_1511\",\"Latitude\":50.87915802001953,\"Longitude\":19.957353591918945},{\"Name\":\"Gr_M3\",\"Latitude\":52.109737396240234,\"Longitude\":20.621410369873047},{\"Name\":\"L1_2676\",\"Latitude\":50.53171157836914,\"Longitude\":19.382801055908203},{\"Name\":\"KO_N7\",\"Latitude\":50.257965087890625,\"Longitude\":19.015220642089844},{\"Name\":\"Sl_H2\",\"Latitude\":50.2979850769043,\"Longitude\":19.37003517150879},{\"Name\":\"LB_M4\",\"Latitude\":50.42272186279297,\"Longitude\":19.38380241394043},{\"Name\":\"My_C\",\"Latitude\":50.56936264038086,\"Longitude\":19.346506118774418},{\"Name\":\"Se_Z\",\"Latitude\":51.9361457824707,\"Longitude\":20.4552059173584},{\"Name\":\"Sd3_H1\",\"Latitude\":50.565277099609375,\"Longitude\":20.053380966186523},{\"Name\":\"KO_E13\",\"Latitude\":50.25667572021485,\"Longitude\":19.02707290649414},{\"Name\":\"L447_128\",\"Latitude\":52.18131637573242,\"Longitude\":20.838930130004883},{\"Name\":\"L4_1309\",\"Latitude\":51.040008544921875,\"Longitude\":20.068756103515625},{\"Name\":\"KO_L\",\"Latitude\":50.25682067871094,\"Longitude\":19.026281356811523},{\"Name\":\"sma_V\",\"Latitude\":50.25818634033203,\"Longitude\":19.273269653320312},{\"Name\":\"DG_N1\",\"Latitude\":50.331485748291016,\"Longitude\":19.17914390563965},{\"Name\":\"L4_331\",\"Latitude\":51.85744857788086,\"Longitude\":20.446773529052734},{\"Name\":\"KZ_B1\",\"Latitude\":50.25653076171875,\"Longitude\":19.07122230529785},{\"Name\":\"L447_101\",\"Latitude\":52.19253158569336,\"Longitude\":20.87307357788086},{\"Name\":\"L1_2790\",\"Latitude\":50.44108200073242,\"Longitude\":19.40411376953125},{\"Name\":\"Dra_M\",\"Latitude\":50.286888122558594,\"Longitude\":19.282968521118164},{\"Name\":\"L2_16D\",\"Latitude\":52.241477966308594,\"Longitude\":21.04231071472168},{\"Name\":\"WDC_P\",\"Latitude\":52.22930908203125,\"Longitude\":21.005619049072266},{\"Name\":\"WSD_J8\",\"Latitude\":52.250736236572266,\"Longitude\":21.04878807067871},{\"Name\":\"DW_W\",\"Latitude\":50.302921295166016,\"Longitude\":19.320140838623047},{\"Name\":\"Jz_D\",\"Latitude\":52.184425354003906,\"Longitude\":20.847991943359375},{\"Name\":\"L1_86S\",\"Latitude\":52.198585510253906,\"Longitude\":20.891437530517575},{\"Name\":\"L1_2661\",\"Latitude\":50.5443229675293,\"Longitude\":19.376943588256836},{\"Name\":\"WSD_Z\",\"Latitude\":52.257232666015625,\"Longitude\":21.066877365112305},{\"Name\":\"L1_140S\",\"Latitude\":52.17643737792969,\"Longitude\":20.8237361907959},{\"Name\":\"Zw_N\",\"Latitude\":50.47037887573242,\"Longitude\":19.42424964904785},{\"Name\":\"L447_87\",\"Latitude\":52.19870376586914,\"Longitude\":20.89196395874023},{\"Name\":\"B_K1\",\"Latitude\":50.30580139160156,\"Longitude\":19.143938064575195},{\"Name\":\"L4_1041\",\"Latitude\":51.27428436279297,\"Longitude\":20.138410568237305},{\"Name\":\"Pr_D\",\"Latitude\":52.172386169433594,\"Longitude\":20.81123733520508},{\"Name\":\"l137_17\",\"Latitude\":50.259952545166016,\"Longitude\":19.00079917907715},{\"Name\":\"JO_F\",\"Latitude\":50.34134292602539,\"Longitude\":19.61983108520508},{\"Name\":\"L4_1018\",\"Latitude\":51.288578033447266,\"Longitude\":20.16053771972656},{\"Name\":\"KO_M1\",\"Latitude\":50.25735092163086,\"Longitude\":19.019954681396484},{\"Name\":\"WGT_D\",\"Latitude\":52.19715881347656,\"Longitude\":20.852842330932617},{\"Name\":\"L4_2035\",\"Latitude\":50.58148193359375,\"Longitude\":19.50727653503418},{\"Name\":\"L4_2023\",\"Latitude\":50.58416748046875,\"Longitude\":19.52524185180664},{\"Name\":\"Pr_B\",\"Latitude\":52.17230987548828,\"Longitude\":20.811296463012695},{\"Name\":\"L1_207S\",\"Latitude\":52.14754104614258,\"Longitude\":20.73562240600586},{\"Name\":\"St_B\",\"Latitude\":51.65760040283203,\"Longitude\":20.40941047668457},{\"Name\":\"Mi_B\",\"Latitude\":50.36091232299805,\"Longitude\":20.013532638549805},{\"Name\":\"JO_H\",\"Latitude\":50.33897399902344,\"Longitude\":19.615768432617188},{\"Name\":\"Se_C\",\"Latitude\":51.9618034362793,\"Longitude\":20.46764373779297},{\"Name\":\"LA_D3\",\"Latitude\":50.45860290527344,\"Longitude\":19.423280715942383},{\"Name\":\"L4_50\",\"Latitude\":52.088375091552734,\"Longitude\":20.55678939819336},{\"Name\":\"L1_267\",\"Latitude\":52.122581481933594,\"Longitude\":20.659929275512695},{\"Name\":\"WZD_Z\",\"Latitude\":52.21767807006836,\"Longitude\":20.95353126525879},{\"Name\":\"KO_N9\",\"Latitude\":50.258060455322266,\"Longitude\":19.015310287475582},{\"Name\":\"L1_354\",\"Latitude\":52.084938049316406,\"Longitude\":20.546735763549805},{\"Name\":\"fake15\",\"Latitude\":52.25537872314453,\"Longitude\":21.085412979125977},{\"Name\":\"LA_E124\",\"Latitude\":50.45441818237305,\"Longitude\":19.419755935668945},{\"Name\":\"L2_13D\",\"Latitude\":52.23365020751953,\"Longitude\":21.027549743652344},{\"Name\":\"Sk_E\",\"Latitude\":50.248382568359375,\"Longitude\":19.098690032958984},{\"Name\":\"Gr_M11\",\"Latitude\":52.11000442504883,\"Longitude\":20.621280670166016},{\"Name\":\"SG_U1\",\"Latitude\":50.27335739135742,\"Longitude\":19.11568832397461},{\"Name\":\"JO1_C\",\"Latitude\":50.34437561035156,\"Longitude\":19.62660026550293},{\"Name\":\"L2_3D\",\"Latitude\":52.22427749633789,\"Longitude\":20.9838809967041},{\"Name\":\"SG_Y\",\"Latitude\":50.27009201049805,\"Longitude\":19.113117218017575},{\"Name\":\"SDN1_F\",\"Latitude\":50.26571273803711,\"Longitude\":19.180599212646484},{\"Name\":\"L62_2649\",\"Latitude\":50.451805114746094,\"Longitude\":20.01333236694336},{\"Name\":\"L1_3022\",\"Latitude\":50.33002471923828,\"Longitude\":19.155338287353516},{\"Name\":\"L447_140\",\"Latitude\":52.17635726928711,\"Longitude\":20.82377243041992},{\"Name\":\"Jz_F\",\"Latitude\":52.181983947753906,\"Longitude\":20.84056282043457},{\"Name\":\"L62_2646\",\"Latitude\":50.45415496826172,\"Longitude\":20.008420944213867},{\"Name\":\"Tl_J\",\"Latitude\":50.42960357666016,\"Longitude\":19.989524841308594},{\"Name\":\"W_G\",\"Latitude\":50.37669372558594,\"Longitude\":19.770620346069336},{\"Name\":\"Id_C\",\"Latitude\":51.45594024658203,\"Longitude\":20.322240829467773},{\"Name\":\"Tl_D\",\"Latitude\":50.43414306640625,\"Longitude\":19.991641998291016},{\"Name\":\"DG_C2\",\"Latitude\":50.33005142211914,\"Longitude\":19.186128616333008},{\"Name\":\"Kr_C\",\"Latitude\":52.03987884521485,\"Longitude\":20.50151824951172},{\"Name\":\"WDC_W\",\"Latitude\":52.23047637939453,\"Longitude\":21.014453887939453},{\"Name\":\"WZD_K2\",\"Latitude\":52.21977996826172,\"Longitude\":20.962675094604492},{\"Name\":\"5431_Zy_D4\",\"Latitude\":52.05671691894531,\"Longitude\":20.462005615234375},{\"Name\":\"L4_765\",\"Latitude\":51.47710418701172,\"Longitude\":20.356534957885746},{\"Name\":\"L1_194S\",\"Latitude\":52.15353012084961,\"Longitude\":20.75394058227539},{\"Name\":\"L1_2728\",\"Latitude\":50.49269104003906,\"Longitude\":19.421707153320312},{\"Name\":\"Pl_B\",\"Latitude\":51.25821304321289,\"Longitude\":20.12401580810547},{\"Name\":\"KZ_H\",\"Latitude\":50.25652313232422,\"Longitude\":19.06297492980957},{\"Name\":\"SDT_A\",\"Latitude\":50.581905364990234,\"Longitude\":20.112396240234375},{\"Name\":\"SPł1_T\",\"Latitude\":50.273780822753906,\"Longitude\":19.119571685791016},{\"Name\":\"L1_102S\",\"Latitude\":52.192413330078125,\"Longitude\":20.872541427612305},{\"Name\":\"L4_1966\",\"Latitude\":50.59521484375,\"Longitude\":19.599796295166016},{\"Name\":\"L186_2870\",\"Latitude\":50.39688873291016,\"Longitude\":19.32570457458496},{\"Name\":\"Se_R\",\"Latitude\":51.943355560302734,\"Longitude\":20.458648681640625},{\"Name\":\"L4_515\",\"Latitude\":51.69447708129883,\"Longitude\":20.413652420043945},{\"Name\":\"DZ_K\",\"Latitude\":50.36749649047851,\"Longitude\":19.26550674438477},{\"Name\":\"Dra_E\",\"Latitude\":50.27890396118164,\"Longitude\":19.277816772460938},{\"Name\":\"Pr_G2\",\"Latitude\":52.16907501220703,\"Longitude\":20.80123519897461},{\"Name\":\"Zw_E4\",\"Latitude\":50.4864616394043,\"Longitude\":19.422719955444336},{\"Name\":\"DG_D\",\"Latitude\":50.3307991027832,\"Longitude\":19.18226623535156},{\"Name\":\"DW_D\",\"Latitude\":50.30363845825195,\"Longitude\":19.296920776367188},{\"Name\":\"L4_1858\",\"Latitude\":50.622833251953125,\"Longitude\":19.7345027923584},{\"Name\":\"L4_543\",\"Latitude\":51.6695671081543,\"Longitude\":20.41256332397461},{\"Name\":\"L1_252S\",\"Latitude\":52.12836837768555,\"Longitude\":20.677579879760746},{\"Name\":\"DZ_U101\",\"Latitude\":50.35532760620117,\"Longitude\":19.25745010375977},{\"Name\":\"SDn_B\",\"Latitude\":50.26604080200195,\"Longitude\":19.18842315673828},{\"Name\":\"DTA_D\",\"Latitude\":50.32765579223633,\"Longitude\":19.38230323791504},{\"Name\":\"Wl_W\",\"Latitude\":52.20452880859375,\"Longitude\":20.910634994506836},{\"Name\":\"SPł1_A\",\"Latitude\":50.26446914672851,\"Longitude\":19.134252548217773},{\"Name\":\"L4_869\",\"Latitude\":51.40470886230469,\"Longitude\":20.266244888305664},{\"Name\":\"LB_Q123\",\"Latitude\":50.4361572265625,\"Longitude\":19.398517608642575},{\"Name\":\"LA_B\",\"Latitude\":50.45877456665039,\"Longitude\":19.423931121826172},{\"Name\":\"LC_S2\",\"Latitude\":50.41665267944336,\"Longitude\":19.36886215209961},{\"Name\":\"L4_1469\",\"Latitude\":50.90901565551758,\"Longitude\":19.989166259765625},{\"Name\":\"KO_N1\",\"Latitude\":50.257789611816406,\"Longitude\":19.014366149902344},{\"Name\":\"SG_N1\",\"Latitude\":50.27800750732422,\"Longitude\":19.124431610107425},{\"Name\":\"Wl_J\",\"Latitude\":52.206424713134766,\"Longitude\":20.91594696044922},{\"Name\":\"L4_90\",\"Latitude\":52.06847381591797,\"Longitude\":20.511524200439453},{\"Name\":\"L4_184\",\"Latitude\":51.98626708984375,\"Longitude\":20.48311233520508},{\"Name\":\"WZD_E\",\"Latitude\":52.22223281860352,\"Longitude\":20.973636627197266},{\"Name\":\"L4_1413\",\"Latitude\":50.95045471191406,\"Longitude\":20.036714553833008},{\"Name\":\"L4_785\",\"Latitude\":51.46470260620117,\"Longitude\":20.33643341064453},{\"Name\":\"DZ_G9\",\"Latitude\":50.36908721923828,\"Longitude\":19.266616821289062},{\"Name\":\"L1_2650\",\"Latitude\":50.554962158203125,\"Longitude\":19.371980667114254},{\"Name\":\"L4_292\",\"Latitude\":51.893348693847656,\"Longitude\":20.45164680480957},{\"Name\":\"Kz_G4\",\"Latitude\":50.479042053222656,\"Longitude\":20.01460075378418},{\"Name\":\"Gr_H4\",\"Latitude\":52.112274169921875,\"Longitude\":20.629196166992188},{\"Name\":\"DS_W\",\"Latitude\":50.31382369995117,\"Longitude\":19.256324768066406},{\"Name\":\"WDC_B\",\"Latitude\":52.22617721557617,\"Longitude\":20.991966247558594},{\"Name\":\"Sl_H1\",\"Latitude\":50.29802322387695,\"Longitude\":19.3701114654541},{\"Name\":\"L1_2852\",\"Latitude\":50.40830993652344,\"Longitude\":19.337316513061523},{\"Name\":\"B_E4\",\"Latitude\":50.31106185913086,\"Longitude\":19.139789581298828},{\"Name\":\"StA_E\",\"Latitude\":50.2244758605957,\"Longitude\":19.038084030151367},{\"Name\":\"L2_15D\",\"Latitude\":52.23711013793945,\"Longitude\":21.034034729003903},{\"Name\":\"SPł1_D\",\"Latitude\":50.26751327514648,\"Longitude\":19.127948760986328},{\"Name\":\"Pmi_B\",\"Latitude\":50.38915252685547,\"Longitude\":19.337535858154297},{\"Name\":\"Wl_B\",\"Latitude\":52.20903778076172,\"Longitude\":20.9239501953125},{\"Name\":\"Zw_O104\",\"Latitude\":50.47013854980469,\"Longitude\":19.424503326416016},{\"Name\":\"LA_F103\",\"Latitude\":50.44557189941406,\"Longitude\":19.40900421142578},{\"Name\":\"Ps_H\",\"Latitude\":50.73767852783203,\"Longitude\":19.827308654785156},{\"Name\":\"WDC_H\",\"Latitude\":52.22811508178711,\"Longitude\":20.999549865722656},{\"Name\":\"L4_1641\",\"Latitude\":50.773231506347656,\"Longitude\":19.878360748291016},{\"Name\":\"KO_M8\",\"Latitude\":50.25709915161133,\"Longitude\":19.01996612548828},{\"Name\":\"L1_355\",\"Latitude\":52.08512115478515,\"Longitude\":20.547155380249023},{\"Name\":\"L447_252\",\"Latitude\":52.12828826904297,\"Longitude\":20.677629470825195},{\"Name\":\"L1_193S\",\"Latitude\":52.15372467041016,\"Longitude\":20.75440788269043},{\"Name\":\"LB_P2\",\"Latitude\":50.42144012451172,\"Longitude\":19.38228988647461},{\"Name\":\"Zw_E2\",\"Latitude\":50.48204040527344,\"Longitude\":19.42313575744629},{\"Name\":\"DS_F\",\"Latitude\":50.30915832519531,\"Longitude\":19.274511337280273},{\"Name\":\"WSD_J12\",\"Latitude\":52.2508430480957,\"Longitude\":21.048688888549805},{\"Name\":\"L1_383\",\"Latitude\":52.07284927368164,\"Longitude\":20.510196685791016},{\"Name\":\"Zw_G1\",\"Latitude\":50.47941589355469,\"Longitude\":19.423175811767575},{\"Name\":\"L4_422\",\"Latitude\":51.777042388916016,\"Longitude\":20.437883377075195},{\"Name\":\"WP_S\",\"Latitude\":50.84123611450195,\"Longitude\":19.93791389465332},{\"Name\":\"L1_2706\",\"Latitude\":50.508392333984375,\"Longitude\":19.40210723876953},{\"Name\":\"l139_bry_J\",\"Latitude\":50.24570083618164,\"Longitude\":18.98554801940918},{\"Name\":\"Zw_C\",\"Latitude\":50.493064880371094,\"Longitude\":19.421388626098633},{\"Name\":\"WSD_K10\",\"Latitude\":52.25263595581055,\"Longitude\":21.054412841796875},{\"Name\":\"L1_327\",\"Latitude\":52.09660720825195,\"Longitude\":20.581802368164062},{\"Name\":\"WZD_K1\",\"Latitude\":52.21989822387695,\"Longitude\":20.962621688842773},{\"Name\":\"L4_595\",\"Latitude\":51.62328338623047,\"Longitude\":20.40039825439453},{\"Name\":\"WSD_M70\",\"Latitude\":52.25536346435547,\"Longitude\":21.06166076660156},{\"Name\":\"L1_3138\",\"Latitude\":50.25742721557617,\"Longitude\":19.080095291137695},{\"Name\":\"Ch1_F\",\"Latitude\":50.39640808105469,\"Longitude\":19.934823989868164},{\"Name\":\"L4_1001\",\"Latitude\":51.30066680908203,\"Longitude\":20.17851829528809},{\"Name\":\"L447_207\",\"Latitude\":52.1474609375,\"Longitude\":20.735666275024418},{\"Name\":\"L186_2852\",\"Latitude\":50.40925598144531,\"Longitude\":19.33985137939453},{\"Name\":\"L1_3128\",\"Latitude\":50.25910568237305,\"Longitude\":19.093761444091797},{\"Name\":\"Ch_C\",\"Latitude\":50.395999908447266,\"Longitude\":19.9433536529541},{\"Name\":\"L4_732\",\"Latitude\":51.502288818359375,\"Longitude\":20.382728576660156},{\"Name\":\"L4_361\",\"Latitude\":51.83174514770508,\"Longitude\":20.441987991333008},{\"Name\":\"L4_1950\",\"Latitude\":50.593017578125,\"Longitude\":19.62220573425293},{\"Name\":\"L4_2100\",\"Latitude\":50.58513259887695,\"Longitude\":19.417734146118164},{\"Name\":\"DZ_O\",\"Latitude\":50.36528778076172,\"Longitude\":19.26352310180664},{\"Name\":\"L2_1D\",\"Latitude\":52.222267150878906,\"Longitude\":20.97563934326172},{\"Name\":\"L1_2886D\",\"Latitude\":50.38994598388672,\"Longitude\":19.307430267333984},{\"Name\":\"WP_N\",\"Latitude\":50.85425567626953,\"Longitude\":19.944854736328125},{\"Name\":\"L62_2666\",\"Latitude\":50.44144821166992,\"Longitude\":20.004901885986328},{\"Name\":\"L4_1882\",\"Latitude\":50.606727600097656,\"Longitude\":19.71527671813965},{\"Name\":\"L4_332\",\"Latitude\":51.857147216796875,\"Longitude\":20.4467716217041},{\"Name\":\"O_C\",\"Latitude\":50.273406982421875,\"Longitude\":19.57697105407715},{\"Name\":\"LA_H324\",\"Latitude\":50.443580627441406,\"Longitude\":19.41024398803711},{\"Name\":\"Kn_C\",\"Latitude\":50.80447769165039,\"Longitude\":19.907712936401367},{\"Name\":\"L1_266\",\"Latitude\":52.12238311767578,\"Longitude\":20.65945816040039},{\"Name\":\"B_E2\",\"Latitude\":50.3107795715332,\"Longitude\":19.139951705932617},{\"Name\":\"LB_M6\",\"Latitude\":50.42270278930664,\"Longitude\":19.383861541748047},{\"Name\":\"L1_3133\",\"Latitude\":50.25846099853515,\"Longitude\":19.08803367614746},{\"Name\":\"Pr_X\",\"Latitude\":52.15915298461914,\"Longitude\":20.77104759216309},{\"Name\":\"WP_K\",\"Latitude\":50.853023529052734,\"Longitude\":19.944480895996097},{\"Name\":\"DTA_Z\",\"Latitude\":50.31601333618164,\"Longitude\":19.37405014038086},{\"Name\":\"L4_1586\",\"Latitude\":50.81538391113281,\"Longitude\":19.916793823242188},{\"Name\":\"L4_1980\",\"Latitude\":50.59598922729492,\"Longitude\":19.57920837402344},{\"Name\":\"L2_12D\",\"Latitude\":52.23383712768555,\"Longitude\":21.027997970581055},{\"Name\":\"DW_F\",\"Latitude\":50.30380630493164,\"Longitude\":19.298587799072266},{\"Name\":\"Wl_N\",\"Latitude\":52.206275939941406,\"Longitude\":20.91465187072754},{\"Name\":\"DZ_B\",\"Latitude\":50.37985610961914,\"Longitude\":19.275110244750977},{\"Name\":\"LC_W2\",\"Latitude\":50.4151611328125,\"Longitude\":19.353290557861328},{\"Name\":\"WSD_B\",\"Latitude\":52.24555587768555,\"Longitude\":21.04363441467285},{\"Name\":\"L4_1897\",\"Latitude\":50.60050964355469,\"Longitude\":19.69473648071289},{\"Name\":\"DZ_P\",\"Latitude\":50.36540985107422,\"Longitude\":19.2635498046875},{\"Name\":\"WZD_K3\",\"Latitude\":52.219970703125,\"Longitude\":20.962570190429688},{\"Name\":\"L4_1310\",\"Latitude\":51.039703369140625,\"Longitude\":20.06882095336914},{\"Name\":\"WDC_K\",\"Latitude\":52.22823715209961,\"Longitude\":20.999446868896484},{\"Name\":\"Kz_C\",\"Latitude\":50.48750686645508,\"Longitude\":20.017303466796875},{\"Name\":\"L2_3DD\",\"Latitude\":52.23017883300781,\"Longitude\":21.013219833374023},{\"Name\":\"L2_11D\",\"Latitude\":52.23162460327149,\"Longitude\":21.020029067993164},{\"Name\":\"L4_1624\",\"Latitude\":50.785030364990234,\"Longitude\":19.891435623168945},{\"Name\":\"L4_1370\",\"Latitude\":50.98736572265625,\"Longitude\":20.05619239807129},{\"Name\":\"L4_1040\",\"Latitude\":51.27402877807617,\"Longitude\":20.138126373291016},{\"Name\":\"Id_S\",\"Latitude\":51.44490432739258,\"Longitude\":20.304248809814453},{\"Name\":\"DZ_F\",\"Latitude\":50.36946487426758,\"Longitude\":19.26715087890625},{\"Name\":\"L1_2971\",\"Latitude\":50.342411041259766,\"Longitude\":19.222726821899418},{\"Name\":\"DZ_N4\",\"Latitude\":50.36575698852539,\"Longitude\":19.26420211791992},{\"Name\":\"Sd1_B2\",\"Latitude\":50.573970794677734,\"Longitude\":20.07621383666992},{\"Name\":\"L4_1997\",\"Latitude\":51.14117431640625,\"Longitude\":20.08091163635254},{\"Name\":\"L4_1981\",\"Latitude\":50.59601593017578,\"Longitude\":19.579683303833008},{\"Name\":\"L4_1470\",\"Latitude\":50.90876007080078,\"Longitude\":19.98893165588379},{\"Name\":\"L4_610\",\"Latitude\":51.6097526550293,\"Longitude\":20.39936065673828},{\"Name\":\"L1_398\",\"Latitude\":52.066314697265625,\"Longitude\":20.490659713745117},{\"Name\":\"W1_D\",\"Latitude\":50.37382125854492,\"Longitude\":19.778169631958008},{\"Name\":\"Za_B\",\"Latitude\":50.35750961303711,\"Longitude\":19.692543029785156},{\"Name\":\"Kzl_L\",\"Latitude\":50.30914688110352,\"Longitude\":19.385013580322266},{\"Name\":\"Kz_R2\",\"Latitude\":50.47283172607422,\"Longitude\":20.011075973510746},{\"Name\":\"L4_1412\",\"Latitude\":50.95017623901367,\"Longitude\":20.03651428222656},{\"Name\":\"L447_52\",\"Latitude\":52.2136116027832,\"Longitude\":20.939172744750977},{\"Name\":\"St_H\",\"Latitude\":51.65131378173828,\"Longitude\":20.4074764251709},{\"Name\":\"L4_633\",\"Latitude\":51.58958053588867,\"Longitude\":20.39764404296875},{\"Name\":\"KO_B\",\"Latitude\":50.25669479370117,\"Longitude\":19.03602600097656},{\"Name\":\"L4_1994\",\"Latitude\":50.595252990722656,\"Longitude\":19.56000709533691},{\"Name\":\"WDC_T\",\"Latitude\":52.22910690307617,\"Longitude\":21.005672454833984},{\"Name\":\"SDn1_D\",\"Latitude\":50.265869140625,\"Longitude\":19.181337356567383},{\"Name\":\"KO_D\",\"Latitude\":50.25676727294922,\"Longitude\":19.03601455688477},{\"Name\":\"L4_1642\",\"Latitude\":50.77296447753906,\"Longitude\":19.878145217895508},{\"Name\":\"L447_228\",\"Latitude\":52.1389045715332,\"Longitude\":20.709815979003903},{\"Name\":\"Ps_V\",\"Latitude\":50.729766845703125,\"Longitude\":19.80620574951172},{\"Name\":\"L4_1019\",\"Latitude\":51.288814544677734,\"Longitude\":20.160810470581055},{\"Name\":\"L2_14D\",\"Latitude\":52.23747253417969,\"Longitude\":21.034637451171875},{\"Name\":\"KMB_Y25\",\"Latitude\":50.22600173950195,\"Longitude\":19.007488250732425},{\"Name\":\"L4_1109\",\"Latitude\":51.217288970947266,\"Longitude\":20.110027313232425},{\"Name\":\"L4_383\",\"Latitude\":51.81127166748047,\"Longitude\":20.440574645996097},{\"Name\":\"L4_1773\",\"Latitude\":50.69742584228515,\"Longitude\":19.73952293395996},{\"Name\":\"L1_340\",\"Latitude\":52.090721130371094,\"Longitude\":20.564170837402344},{\"Name\":\"LA_C1\",\"Latitude\":50.45890808105469,\"Longitude\":19.42359161376953},{\"Name\":\"WP_J\",\"Latitude\":50.85874938964844,\"Longitude\":19.94733238220215},{\"Name\":\"L4_1181\",\"Latitude\":51.15439224243164,\"Longitude\":20.08755874633789},{\"Name\":\"WP_B\",\"Latitude\":50.867916107177734,\"Longitude\":19.951749801635746},{\"Name\":\"LC_Y\",\"Latitude\":50.41511917114258,\"Longitude\":19.353294372558594},{\"Name\":\"DG_A\",\"Latitude\":50.33022689819336,\"Longitude\":19.19543838500977},{\"Name\":\"WZD_H22\",\"Latitude\":52.22003173828125,\"Longitude\":20.96773338317871},{\"Name\":\"Ol_N\",\"Latitude\":51.09741973876953,\"Longitude\":20.06859588623047},{\"Name\":\"L1_3023\",\"Latitude\":50.330265045166016,\"Longitude\":19.156009674072266},{\"Name\":\"L4_198\",\"Latitude\":51.97574996948242,\"Longitude\":20.475210189819336},{\"Name\":\"L45_116\",\"Latitude\":52.25661849975586,\"Longitude\":21.066511154174805},{\"Name\":\"SPł1_C\",\"Latitude\":50.267425537109375,\"Longitude\":19.128276824951172},{\"Name\":\"SDn1_J\",\"Latitude\":50.26558303833008,\"Longitude\":19.180578231811523},{\"Name\":\"Tl_N\",\"Latitude\":50.422019958496094,\"Longitude\":19.988710403442383},{\"Name\":\"L4_839\",\"Latitude\":51.4282341003418,\"Longitude\":20.283443450927734},{\"Name\":\"KJw_A\",\"Latitude\":50.23909759521485,\"Longitude\":19.08216094970703},{\"Name\":\"L8_2756\",\"Latitude\":50.36969757080078,\"Longitude\":20.01429557800293},{\"Name\":\"L4_1392\",\"Latitude\":50.966705322265625,\"Longitude\":20.04793357849121},{\"Name\":\"SG_S\",\"Latitude\":50.273704528808594,\"Longitude\":19.117319107055664},{\"Name\":\"L4_2161\",\"Latitude\":50.543331146240234,\"Longitude\":19.37611198425293},{\"Name\":\"SG_H2\",\"Latitude\":50.28338623046875,\"Longitude\":19.13555908203125},{\"Name\":\"DW_H\",\"Latitude\":50.30352020263672,\"Longitude\":19.302444458007812},{\"Name\":\"L4_1354\",\"Latitude\":50.99965286254883,\"Longitude\":20.061105728149418},{\"Name\":\"SMA_B\",\"Latitude\":50.26854705810547,\"Longitude\":19.269495010375977},{\"Name\":\"L1_2781\",\"Latitude\":50.44872283935547,\"Longitude\":19.412609100341797},{\"Name\":\"Pr_L3\",\"Latitude\":52.16217803955078,\"Longitude\":20.780431747436523},{\"Name\":\"DW_T\",\"Latitude\":50.302879333496094,\"Longitude\":19.32536506652832},{\"Name\":\"KZ_K\",\"Latitude\":50.25757598876953,\"Longitude\":19.05584144592285},{\"Name\":\"L4_596\",\"Latitude\":51.622989654541016,\"Longitude\":20.400440216064453},{\"Name\":\"L4_1281\",\"Latitude\":51.065956115722656,\"Longitude\":20.068683624267575},{\"Name\":\"LC_S1\",\"Latitude\":50.416690826416016,\"Longitude\":19.36884880065918},{\"Name\":\"L571_19\",\"Latitude\":50.81580352783203,\"Longitude\":19.91950798034668},{\"Name\":\"L4_168N\",\"Latitude\":52.00070571899414,\"Longitude\":20.488554000854492},{\"Name\":\"L4_611\",\"Latitude\":51.61006164550781,\"Longitude\":20.399320602416992},{\"Name\":\"WZD_O\",\"Latitude\":52.217071533203125,\"Longitude\":20.957443237304688},{\"Name\":\"SMA_G\",\"Latitude\":50.26546478271485,\"Longitude\":19.268451690673828},{\"Name\":\"DZ_D\",\"Latitude\":50.3751220703125,\"Longitude\":19.271608352661133},{\"Name\":\"Zw_E5\",\"Latitude\":50.48470687866211,\"Longitude\":19.422529220581055},{\"Name\":\"L4_2141\",\"Latitude\":50.56036376953125,\"Longitude\":19.374740600585938},{\"Name\":\"WDC_R\",\"Latitude\":52.22924041748047,\"Longitude\":21.005638122558594},{\"Name\":\"L447_139\",\"Latitude\":52.176509857177734,\"Longitude\":20.82411193847656},{\"Name\":\"Gr_M14\",\"Latitude\":52.1098747253418,\"Longitude\":20.621427536010746},{\"Name\":\"Ol_H\",\"Latitude\":51.103397369384766,\"Longitude\":20.068708419799805},{\"Name\":\"L4_51\",\"Latitude\":52.08856964111328,\"Longitude\":20.557157516479492},{\"Name\":\"Kn_F\",\"Latitude\":50.79597854614258,\"Longitude\":19.90076446533203},{\"Name\":\"DZ_S101\",\"Latitude\":50.36174011230469,\"Longitude\":19.261009216308594},{\"Name\":\"L4_983\",\"Latitude\":51.31502151489258,\"Longitude\":20.19109344482422},{\"Name\":\"Gr_D\",\"Latitude\":52.11677932739258,\"Longitude\":20.642379760742188},{\"Name\":\"Kz_D\",\"Latitude\":50.48687744140625,\"Longitude\":20.016942977905273},{\"Name\":\"L4_109\",\"Latitude\":52.05271530151367,\"Longitude\":20.505794525146484},{\"Name\":\"O1_H\",\"Latitude\":50.27581787109375,\"Longitude\":19.56117057800293},{\"Name\":\"Kz_S1\",\"Latitude\":50.472862243652344,\"Longitude\":20.01095199584961},{\"Name\":\"L572_25\",\"Latitude\":50.830116271972656,\"Longitude\":19.928682327270508},{\"Name\":\"LA_E130\",\"Latitude\":50.4543571472168,\"Longitude\":19.41994857788086},{\"Name\":\"L1_45S\",\"Latitude\":52.21578598022461,\"Longitude\":20.94485855102539},{\"Name\":\"WDC_G\",\"Latitude\":52.22804260253906,\"Longitude\":20.999589920043945},{\"Name\":\"Wl_M\",\"Latitude\":52.20571517944336,\"Longitude\":20.913259506225582},{\"Name\":\"L1_2980\",\"Latitude\":50.33687973022461,\"Longitude\":19.210519790649418},{\"Name\":\"L1_2952\",\"Latitude\":50.3514404296875,\"Longitude\":19.24297332763672},{\"Name\":\"5431_Zy_B\",\"Latitude\":52.05958557128906,\"Longitude\":20.47032165527344},{\"Name\":\"DW_N\",\"Latitude\":50.303184509277344,\"Longitude\":19.311037063598633},{\"Name\":\"KO_K\",\"Latitude\":50.25675964355469,\"Longitude\":19.02593994140625},{\"Name\":\"L1_2719\",\"Latitude\":50.50083923339844,\"Longitude\":19.411636352539062},{\"Name\":\"SKz_M\",\"Latitude\":50.28367614746094,\"Longitude\":19.233285903930664},{\"Name\":\"DZ_X\",\"Latitude\":50.35972595214844,\"Longitude\":19.25824928283691},{\"Name\":\"L1_2718\",\"Latitude\":50.50040817260742,\"Longitude\":19.412267684936523},{\"Name\":\"Kn_A\",\"Latitude\":50.8044319152832,\"Longitude\":19.907838821411133},{\"Name\":\"LA_F119\",\"Latitude\":50.44362258911133,\"Longitude\":19.406522750854492},{\"Name\":\"DZ_Z\",\"Latitude\":50.34954071044922,\"Longitude\":19.25580406188965},{\"Name\":\"WSD_L70\",\"Latitude\":52.253509521484375,\"Longitude\":21.05719566345215},{\"Name\":\"KO_O\",\"Latitude\":50.256622314453125,\"Longitude\":19.00676155090332},{\"Name\":\"L4_346\",\"Latitude\":51.84486389160156,\"Longitude\":20.44394874572754},{\"Name\":\"DZ_S102\",\"Latitude\":50.361717224121094,\"Longitude\":19.261062622070312},{\"Name\":\"DZ_C12\",\"Latitude\":50.374534606933594,\"Longitude\":19.271059036254883},{\"Name\":\"L4_766\",\"Latitude\":51.47686767578125,\"Longitude\":20.35624885559082},{\"Name\":\"Bo_F1\",\"Latitude\":50.26409530639648,\"Longitude\":19.455537796020508},{\"Name\":\"Cz_O\",\"Latitude\":50.823875427246094,\"Longitude\":19.94357681274414},{\"Name\":\"DZ_S104\",\"Latitude\":50.36170959472656,\"Longitude\":19.26112365722656},{\"Name\":\"Kr_Z\",\"Latitude\":52.01338195800781,\"Longitude\":20.492769241333008},{\"Name\":\"Gr_B\",\"Latitude\":52.1167106628418,\"Longitude\":20.64245986938477},{\"Name\":\"L1_55S\",\"Latitude\":52.212188720703125,\"Longitude\":20.93315696716309},{\"Name\":\"LB_H1\",\"Latitude\":50.428741455078125,\"Longitude\":19.39034843444824},{\"Name\":\"WSD_K2\",\"Latitude\":52.252628326416016,\"Longitude\":21.05544662475586},{\"Name\":\"DGHK_G\",\"Latitude\":50.33953857421875,\"Longitude\":19.257923126220703},{\"Name\":\"L447_102\",\"Latitude\":52.1922607421875,\"Longitude\":20.872629165649418},{\"Name\":\"L1_60S\",\"Latitude\":52.2105598449707,\"Longitude\":20.928308486938477},{\"Name\":\"WSD_J10\",\"Latitude\":52.25078582763672,\"Longitude\":21.048744201660156},{\"Name\":\"Sl_E2\",\"Latitude\":50.29417037963867,\"Longitude\":19.37533950805664},{\"Name\":\"Ch1_H\",\"Latitude\":50.39584732055664,\"Longitude\":19.928442001342773},{\"Name\":\"L4_167\",\"Latitude\":52.000709533691406,\"Longitude\":20.488487243652344},{\"Name\":\"L4_31\",\"Latitude\":52.096805572509766,\"Longitude\":20.582008361816406},{\"Name\":\"Tl_H\",\"Latitude\":50.42952346801758,\"Longitude\":19.989606857299805},{\"Name\":\"WP_P\",\"Latitude\":50.854270935058594,\"Longitude\":19.944765090942383},{\"Name\":\"L4_1625\",\"Latitude\":50.78530502319336,\"Longitude\":19.891632080078125},{\"Name\":\"KO_E18\",\"Latitude\":50.25643157958984,\"Longitude\":19.027475357055664},{\"Name\":\"KMB_M\",\"Latitude\":50.22768020629883,\"Longitude\":19.016437530517575},{\"Name\":\"LC_S7\",\"Latitude\":50.41595077514648,\"Longitude\":19.358530044555664},{\"Name\":\"L4_668\",\"Latitude\":51.55804061889648,\"Longitude\":20.395153045654297},{\"Name\":\"l139_bry_e\",\"Latitude\":50.25168991088867,\"Longitude\":18.99483299255371},{\"Name\":\"L2_18D\",\"Latitude\":52.2458381652832,\"Longitude\":21.043581008911133},{\"Name\":\"L4_1489\",\"Latitude\":50.89529037475586,\"Longitude\":19.97208023071289},{\"Name\":\"DG_P\",\"Latitude\":50.33234024047851,\"Longitude\":19.171592712402344},{\"Name\":\"Gr_O3\",\"Latitude\":52.10728454589844,\"Longitude\":20.614017486572266},{\"Name\":\"WZD_U1\",\"Latitude\":52.21855163574219,\"Longitude\":20.95608139038086},{\"Name\":\"L4_653\",\"Latitude\":51.57154083251953,\"Longitude\":20.39618492126465},{\"Name\":\"Ssc_D\",\"Latitude\":50.216827392578125,\"Longitude\":19.00591087341309},{\"Name\":\"LB_O\",\"Latitude\":50.430660247802734,\"Longitude\":19.39275550842285},{\"Name\":\"L4_421\",\"Latitude\":51.777347564697266,\"Longitude\":20.43788719177246},{\"Name\":\"L4_277\",\"Latitude\":51.907135009765625,\"Longitude\":20.451736450195312},{\"Name\":\"Pr_Z\",\"Latitude\":52.15907669067383,\"Longitude\":20.77111053466797},{\"Name\":\"Dra_L\",\"Latitude\":50.286865234375,\"Longitude\":19.283063888549805},{\"Name\":\"L4_900\",\"Latitude\":51.378055572509766,\"Longitude\":20.2491512298584},{\"Name\":\"L4_711\",\"Latitude\":51.51958084106445,\"Longitude\":20.39191436767578},{\"Name\":\"B_S\",\"Latitude\":50.30105972290039,\"Longitude\":19.1450138092041},{\"Name\":\"Pr_G3\",\"Latitude\":52.1689338684082,\"Longitude\":20.80097770690918},{\"Name\":\"WP_U\",\"Latitude\":50.8411979675293,\"Longitude\":19.93803977966309},{\"Name\":\"L4_952\",\"Latitude\":51.33835983276367,\"Longitude\":20.20985984802246},{\"Name\":\"Str_C\",\"Latitude\":50.71567153930664,\"Longitude\":19.799959182739254},{\"Name\":\"Bo_L\",\"Latitude\":50.266239166259766,\"Longitude\":19.444074630737305},{\"Name\":\"Kz_S7\",\"Latitude\":50.47317886352539,\"Longitude\":20.010818481445312},{\"Name\":\"LC_Z\",\"Latitude\":50.415061950683594,\"Longitude\":19.35331153869629},{\"Name\":\"L4_439\",\"Latitude\":51.76259994506836,\"Longitude\":20.431650161743164},{\"Name\":\"L4_2036\",\"Latitude\":50.581424713134766,\"Longitude\":19.506832122802734},{\"Name\":\"L4_529\",\"Latitude\":51.68126678466797,\"Longitude\":20.4130859375},{\"Name\":\"WZD_G4\",\"Latitude\":52.220664978027344,\"Longitude\":20.967365264892575},{\"Name\":\"WZD_G6\",\"Latitude\":52.220550537109375,\"Longitude\":20.96746063232422},{\"Name\":\"Za_D\",\"Latitude\":50.34998321533203,\"Longitude\":19.688674926757812},{\"Name\":\"L1_2851\",\"Latitude\":50.408634185791016,\"Longitude\":19.337574005126953},{\"Name\":\"L4_1967\",\"Latitude\":50.595218658447266,\"Longitude\":19.600257873535156},{\"Name\":\"Se_H\",\"Latitude\":51.953731536865234,\"Longitude\":20.463775634765625},{\"Name\":\"L4_308\",\"Latitude\":51.87852478027344,\"Longitude\":20.451417922973633},{\"Name\":\"L4_1490\",\"Latitude\":50.89503479003906,\"Longitude\":19.971843719482425},{\"Name\":\"L4_1088\",\"Latitude\":51.23618698120117,\"Longitude\":20.112632751464844},{\"Name\":\"L1_3036\",\"Latitude\":50.32505798339844,\"Longitude\":19.139171600341797},{\"Name\":\"Tl_G\",\"Latitude\":50.42955017089844,\"Longitude\":19.98973274230957},{\"Name\":\"WSD_L18\",\"Latitude\":52.25358581542969,\"Longitude\":21.05758476257324},{\"Name\":\"L1_367\",\"Latitude\":52.079349517822266,\"Longitude\":20.529773712158203},{\"Name\":\"L4_1828\",\"Latitude\":50.649932861328125,\"Longitude\":19.734848022460938},{\"Name\":\"L1_2899D\",\"Latitude\":50.38759231567383,\"Longitude\":19.2890625},{\"Name\":\"Kr_R\",\"Latitude\":52.02132034301758,\"Longitude\":20.495342254638672},{\"Name\":\"GA_D\",\"Latitude\":50.39847183227539,\"Longitude\":19.860462188720703},{\"Name\":\"L447_208\",\"Latitude\":52.14726257324219,\"Longitude\":20.73519515991211},{\"Name\":\"SG_N4\",\"Latitude\":50.2779655456543,\"Longitude\":19.124650955200195},{\"Name\":\"L447_194\",\"Latitude\":52.15338516235352,\"Longitude\":20.75379753112793},{\"Name\":\"L2_17D\",\"Latitude\":52.24121856689453,\"Longitude\":21.04204559326172},{\"Name\":\"L2_4D\",\"Latitude\":52.22405624389648,\"Longitude\":20.98245620727539},{\"Name\":\"Zes_B\",\"Latitude\":50.806983947753906,\"Longitude\":19.86952018737793},{\"Name\":\"L4_1355\",\"Latitude\":50.99995422363281,\"Longitude\":20.06116104125977},{\"Name\":\"DZ_C10\",\"Latitude\":50.374542236328125,\"Longitude\":19.270998001098633},{\"Name\":\"L1_328\",\"Latitude\":52.09640884399414,\"Longitude\":20.581336975097656},{\"Name\":\"KZ_O\",\"Latitude\":50.257625579833984,\"Longitude\":19.04734992980957},{\"Name\":\"Zw_H3\",\"Latitude\":50.477046966552734,\"Longitude\":19.423330307006836},{\"Name\":\"l137_22\",\"Latitude\":50.26004409790039,\"Longitude\":19.000579833984375},{\"Name\":\"L4_345\",\"Latitude\":51.845157623291016,\"Longitude\":20.443950653076172},{\"Name\":\"L4_1774\",\"Latitude\":50.69710540771485,\"Longitude\":19.739307403564453},{\"Name\":\"Gr_X\",\"Latitude\":52.10215759277344,\"Longitude\":20.59835624694824},{\"Name\":\"O_A\",\"Latitude\":50.273406982421875,\"Longitude\":19.585243225097656},{\"Name\":\"Mi_E\",\"Latitude\":50.35531234741211,\"Longitude\":20.01166725158691},{\"Name\":\"L4_1951\",\"Latitude\":50.593017578125,\"Longitude\":19.622657775878903},{\"Name\":\"W_K\",\"Latitude\":50.37895965576172,\"Longitude\":19.764562606811523},{\"Name\":\"WSD_S\",\"Latitude\":52.255226135253906,\"Longitude\":21.06739616394043},{\"Name\":\"LB_R2\",\"Latitude\":50.43121337890625,\"Longitude\":19.39318084716797},{\"Name\":\"Gr_M4\",\"Latitude\":52.10969161987305,\"Longitude\":20.621450424194336},{\"Name\":\"Gr_H3\",\"Latitude\":52.1124267578125,\"Longitude\":20.629507064819336},{\"Name\":\"GW_B\",\"Latitude\":50.582462310791016,\"Longitude\":19.48823356628418},{\"Name\":\"LB_H3\",\"Latitude\":50.42932891845703,\"Longitude\":19.39081382751465},{\"Name\":\"Sl_K\",\"Latitude\":50.300636291503906,\"Longitude\":19.36325454711914},{\"Name\":\"L8_2704\",\"Latitude\":50.41305923461914,\"Longitude\":19.99679946899414},{\"Name\":\"L4_784\",\"Latitude\":51.464481353759766,\"Longitude\":20.336177825927734},{\"Name\":\"l137_ktc_u1\",\"Latitude\":50.26447296142578,\"Longitude\":18.987720489501953},{\"Name\":\"L4_1918\",\"Latitude\":50.594451904296875,\"Longitude\":19.66730308532715},{\"Name\":\"DS_V\",\"Latitude\":50.31161880493164,\"Longitude\":19.266157150268555},{\"Name\":\"KO_N10\",\"Latitude\":50.2574462890625,\"Longitude\":19.014516830444336},{\"Name\":\"L4_667\",\"Latitude\":51.558353424072266,\"Longitude\":20.395112991333008},{\"Name\":\"L4_751\",\"Latitude\":51.48695373535156,\"Longitude\":20.370283126831055},{\"Name\":\"Ga_B\",\"Latitude\":50.39776992797851,\"Longitude\":19.863380432128903},{\"Name\":\"L447_127\",\"Latitude\":52.1815071105957,\"Longitude\":20.83938217163086},{\"Name\":\"SDn_W\",\"Latitude\":50.26510238647461,\"Longitude\":19.16189956665039},{\"Name\":\"Gr_H2\",\"Latitude\":52.113258361816406,\"Longitude\":20.631607055664062},{\"Name\":\"L1_2885D\",\"Latitude\":50.39006042480469,\"Longitude\":19.308034896850582},{\"Name\":\"Kz_G2\",\"Latitude\":50.4798469543457,\"Longitude\":20.01494026184082},{\"Name\":\"LA_E2\",\"Latitude\":50.45185089111328,\"Longitude\":19.416162490844727},{\"Name\":\"Tl_E\",\"Latitude\":50.43389892578125,\"Longitude\":19.991586685180664},{\"Name\":\"WSD_J3\",\"Latitude\":52.25029373168945,\"Longitude\":21.048805236816406},{\"Name\":\"L4_1131\",\"Latitude\":51.1971549987793,\"Longitude\":20.107316970825195},{\"Name\":\"L4_967\",\"Latitude\":51.32682800292969,\"Longitude\":20.20054817199707},{\"Name\":\"L4_360\",\"Latitude\":51.83145523071289,\"Longitude\":20.442033767700195},{\"Name\":\"L447_270\",\"Latitude\":52.12076950073242,\"Longitude\":20.654855728149418},{\"Name\":\"Ju_G\",\"Latitude\":50.270992279052734,\"Longitude\":19.21490478515625},{\"Name\":\"L2_12DN\",\"Latitude\":52.23367691040039,\"Longitude\":21.027517318725582},{\"Name\":\"l137_16n\",\"Latitude\":50.25992202758789,\"Longitude\":19.000761032104492},{\"Name\":\"L62_2656\",\"Latitude\":50.44701385498047,\"Longitude\":20.015275955200195},{\"Name\":\"Pr_K2\",\"Latitude\":52.16449737548828,\"Longitude\":20.787202835083008},{\"Name\":\"Zes_A\",\"Latitude\":50.80816650390625,\"Longitude\":19.873485565185547},{\"Name\":\"KZ_F\",\"Latitude\":50.2565803527832,\"Longitude\":19.063335418701172},{\"Name\":\"Tl_B\",\"Latitude\":50.43779373168945,\"Longitude\":19.994890213012695},{\"Name\":\"L4_1510\",\"Latitude\":50.87863540649414,\"Longitude\":19.9571590423584},{\"Name\":\"Pr_G4\",\"Latitude\":52.16884994506836,\"Longitude\":20.80101776123047},{\"Name\":\"DZ_G13\",\"Latitude\":50.368797302246094,\"Longitude\":19.2662410736084},{\"Name\":\"L4_32\",\"Latitude\":52.09660720825195,\"Longitude\":20.58161735534668},{\"Name\":\"L447_223\",\"Latitude\":52.141387939453125,\"Longitude\":20.71723175048828},{\"Name\":\"W1_C\",\"Latitude\":50.374061584472656,\"Longitude\":19.77776527404785},{\"Name\":\"SDn_N\",\"Latitude\":50.26546478271485,\"Longitude\":19.17053604125977},{\"Name\":\"Kr_S\",\"Latitude\":52.022464752197266,\"Longitude\":20.49561882019043},{\"Name\":\"L1_2955\",\"Latitude\":50.350059509277344,\"Longitude\":19.239789962768555},{\"Name\":\"L4_262\",\"Latitude\":51.92032241821289,\"Longitude\":20.45195198059082},{\"Name\":\"SDn_P\",\"Latitude\":50.2653694152832,\"Longitude\":19.170560836791992},{\"Name\":\"Se_B\",\"Latitude\":51.961788177490234,\"Longitude\":20.46770477294922},{\"Name\":\"SKz_T\",\"Latitude\":50.2813606262207,\"Longitude\":19.23659896850586},{\"Name\":\"DTA_C2\",\"Latitude\":50.32820510864258,\"Longitude\":19.380599975585938},{\"Name\":\"B_D\",\"Latitude\":50.31549072265625,\"Longitude\":19.136240005493164},{\"Name\":\"DZ_A\",\"Latitude\":50.37981414794922,\"Longitude\":19.275218963623047},{\"Name\":\"L4_1280\",\"Latitude\":51.06565475463867,\"Longitude\":20.068748474121097},{\"Name\":\"L1_253S\",\"Latitude\":52.128570556640625,\"Longitude\":20.67806625366211},{\"Name\":\"L1_87S\",\"Latitude\":52.198787689208984,\"Longitude\":20.891931533813477},{\"Name\":\"Zw_R\",\"Latitude\":50.45979309082031,\"Longitude\":19.424633026123047},{\"Name\":\"L4_885\",\"Latitude\":51.39103698730469,\"Longitude\":20.25625991821289},{\"Name\":\"Ps_J\",\"Latitude\":50.73784255981445,\"Longitude\":19.828001022338867},{\"Name\":\"DZ_L1\",\"Latitude\":50.36744689941406,\"Longitude\":19.265789031982425},{\"Name\":\"Kz_F1\",\"Latitude\":50.47986602783203,\"Longitude\":20.01487159729004},{\"Name\":\"L1_223S\",\"Latitude\":52.141483306884766,\"Longitude\":20.71718406677246},{\"Name\":\"L4_1216\",\"Latitude\":51.1229133605957,\"Longitude\":20.071800231933594},{\"Name\":\"WSD_L26\",\"Latitude\":52.25339889526367,\"Longitude\":21.0612735748291},{\"Name\":\"WZD_G1\",\"Latitude\":52.22105026245117,\"Longitude\":20.96822166442871},{\"Name\":\"OP_G\",\"Latitude\":51.36104965209961,\"Longitude\":20.234647750854492},{\"Name\":\"WP_M\",\"Latitude\":50.85265350341797,\"Longitude\":19.944149017333984},{\"Name\":\"Ps_N\",\"Latitude\":50.73450469970703,\"Longitude\":19.818618774414062},{\"Name\":\"Ju_A\",\"Latitude\":50.2733154296875,\"Longitude\":19.23419761657715},{\"Name\":\"L1_2963\",\"Latitude\":50.51871109008789,\"Longitude\":19.389490127563477},{\"Name\":\"L1_368\",\"Latitude\":52.07916259765625,\"Longitude\":20.52933120727539},{\"Name\":\"L1_2651\",\"Latitude\":50.5549430847168,\"Longitude\":19.37192153930664},{\"Name\":\"Id_K\",\"Latitude\":51.450138092041016,\"Longitude\":20.31296157836914},{\"Name\":\"L1_3071\",\"Latitude\":50.29560089111328,\"Longitude\":19.143922805786133},{\"Name\":\"DW_B\",\"Latitude\":50.30418395996094,\"Longitude\":19.292245864868164},{\"Name\":\"L4_750\",\"Latitude\":51.4866828918457,\"Longitude\":20.370086669921875},{\"Name\":\"L4_1454\",\"Latitude\":50.91936874389648,\"Longitude\":20.00214576721191},{\"Name\":\"L4_438\",\"Latitude\":51.762298583984375,\"Longitude\":20.43157386779785},{\"Name\":\"L62_2639\",\"Latitude\":50.458587646484375,\"Longitude\":20.004240036010746},{\"Name\":\"KO_N4\",\"Latitude\":50.257606506347656,\"Longitude\":19.01483154296875},{\"Name\":\"KO_M10\",\"Latitude\":50.25702667236328,\"Longitude\":19.019775390625},{\"Name\":\"Pmi_D\",\"Latitude\":50.38284683227539,\"Longitude\":19.343202590942383},{\"Name\":\"L4_1656\",\"Latitude\":50.762298583984375,\"Longitude\":19.866315841674805},{\"Name\":\"L4_291\",\"Latitude\":51.89363861083984,\"Longitude\":20.45158576965332},{\"Name\":\"LB_G1\",\"Latitude\":50.43915939331055,\"Longitude\":19.401926040649418},{\"Name\":\"WZD_G8\",\"Latitude\":52.22047805786133,\"Longitude\":20.967500686645508},{\"Name\":\"L4_654\",\"Latitude\":51.57123565673828,\"Longitude\":20.396224975585938},{\"Name\":\"L4_1859\",\"Latitude\":50.62311935424805,\"Longitude\":19.73460578918457},{\"Name\":\"LC_S3\",\"Latitude\":50.416748046875,\"Longitude\":19.36884117126465},{\"Name\":\"Id_Z\",\"Latitude\":51.43844985961914,\"Longitude\":20.294145584106445},{\"Name\":\"L1_222S\",\"Latitude\":52.14127349853515,\"Longitude\":20.71672248840332},{\"Name\":\"L62_2663\",\"Latitude\":50.44232940673828,\"Longitude\":20.007211685180664},{\"Name\":\"L4_1296\",\"Latitude\":51.0526008605957,\"Longitude\":20.068784713745117},{\"Name\":\"DG_C1\",\"Latitude\":50.33001327514648,\"Longitude\":19.186767578125},{\"Name\":\"L4_855\",\"Latitude\":51.41661071777344,\"Longitude\":20.27494239807129},{\"Name\":\"L160_2869\",\"Latitude\":50.39844512939453,\"Longitude\":19.327417373657227},{\"Name\":\"L1_2665\",\"Latitude\":50.54202651977539,\"Longitude\":19.3779354095459},{\"Name\":\"Bo_D2\",\"Latitude\":50.2639274597168,\"Longitude\":19.46341133117676},{\"Name\":\"OP_B\",\"Latitude\":51.366153717041016,\"Longitude\":20.240488052368164},{\"Name\":\"L3_56LN\",\"Latitude\":52.211212158203125,\"Longitude\":20.930744171142575},{\"Name\":\"DP1_K\",\"Latitude\":50.29965591430664,\"Longitude\":19.28674697875977},{\"Name\":\"L186_2900\",\"Latitude\":50.387451171875,\"Longitude\":19.288978576660156},{\"Name\":\"Sl_C\",\"Latitude\":50.28844451904297,\"Longitude\":19.37969398498535},{\"Name\":\"GW_H\",\"Latitude\":50.583595275878906,\"Longitude\":19.47561264038086},{\"Name\":\"L4_868\",\"Latitude\":51.404422760009766,\"Longitude\":20.2661075592041},{\"Name\":\"GW_O\",\"Latitude\":50.584617614746094,\"Longitude\":19.466554641723633},{\"Name\":\"L3_62L\",\"Latitude\":52.20884704589844,\"Longitude\":20.92336654663086},{\"Name\":\"WSD_K4\",\"Latitude\":52.2524299621582,\"Longitude\":21.05446434020996},{\"Name\":\"Gr_G4\",\"Latitude\":52.11518478393555,\"Longitude\":20.63799285888672},{\"Name\":\"L4_1146\",\"Latitude\":51.18385314941406,\"Longitude\":20.102458953857425},{\"Name\":\"L186_2886\",\"Latitude\":50.389923095703125,\"Longitude\":19.307920455932617},{\"Name\":\"L4_2199\",\"Latitude\":50.512481689453125,\"Longitude\":19.39661026000977},{\"Name\":\"L4_1564\",\"Latitude\":50.830692291259766,\"Longitude\":19.9294490814209},{\"Name\":\"L4_476\",\"Latitude\":51.729469299316406,\"Longitude\":20.416046142578125},{\"Name\":\"Zw_S3\",\"Latitude\":50.4674072265625,\"Longitude\":19.42439842224121},{\"Name\":\"L2_10D\",\"Latitude\":52.23172378540039,\"Longitude\":21.020309448242188},{\"Name\":\"DW_K8\",\"Latitude\":50.30342483520508,\"Longitude\":19.302425384521484},{\"Name\":\"L4_1217\",\"Latitude\":51.12320327758789,\"Longitude\":20.07187843322754},{\"Name\":\"SPł1_W\",\"Latitude\":50.27582931518555,\"Longitude\":19.12088203430176},{\"Name\":\"Gr_Z\",\"Latitude\":52.10206985473633,\"Longitude\":20.59841537475586},{\"Name\":\"L1_2677\",\"Latitude\":50.532325744628906,\"Longitude\":19.382448196411133},{\"Name\":\"L1_2966\",\"Latitude\":50.34450149536133,\"Longitude\":19.227508544921875},{\"Name\":\"Pr_L1\",\"Latitude\":52.16228866577149,\"Longitude\":20.78034019470215},{\"Name\":\"Gr_N4\",\"Latitude\":52.10862350463867,\"Longitude\":20.618568420410156},{\"Name\":\"OP_W\",\"Latitude\":51.34905242919922,\"Longitude\":20.22065544128418},{\"Name\":\"L4_455\",\"Latitude\":51.74787902832031,\"Longitude\":20.4245548248291},{\"Name\":\"L1_3121\",\"Latitude\":50.262229919433594,\"Longitude\":19.10563850402832},{\"Name\":\"Ol_L\",\"Latitude\":51.09676742553711,\"Longitude\":20.0687255859375},{\"Name\":\"L1_2638\",\"Latitude\":50.564788818359375,\"Longitude\":19.36251640319824},{\"Name\":\"Ch_A\",\"Latitude\":50.39645767211914,\"Longitude\":19.950780868530273},{\"Name\":\"L4_1130\",\"Latitude\":51.19684982299805,\"Longitude\":20.10733413696289},{\"Name\":\"L2_2DNN\",\"Latitude\":52.23020935058594,\"Longitude\":21.013195037841797},{\"Name\":\"L4_1267\",\"Latitude\":51.07878494262695,\"Longitude\":20.068649291992188},{\"Name\":\"L4_1807\",\"Latitude\":50.6685905456543,\"Longitude\":19.72888565063477},{\"Name\":\"SG_B\",\"Latitude\":50.286773681640625,\"Longitude\":19.141246795654297},{\"Name\":\"Ol_O\",\"Latitude\":51.097801208496094,\"Longitude\":20.068531036376953},{\"Name\":\"KO_G16\",\"Latitude\":50.25664138793945,\"Longitude\":19.02519416809082},{\"Name\":\"DGHK_L\",\"Latitude\":50.33107376098633,\"Longitude\":19.262630462646484},{\"Name\":\"Kr_F\",\"Latitude\":52.0296516418457,\"Longitude\":20.498010635375977},{\"Name\":\"Ps_W\",\"Latitude\":50.72929382324219,\"Longitude\":19.80512237548828},{\"Name\":\"L4_1726\",\"Latitude\":50.72321319580078,\"Longitude\":19.78887367248535},{\"Name\":\"Gr_M1\",\"Latitude\":52.10979080200195,\"Longitude\":20.62085723876953},{\"Name\":\"L4_1333\",\"Latitude\":51.01949691772461,\"Longitude\":20.068422317504883},{\"Name\":\"L4_1673\",\"Latitude\":50.749847412109375,\"Longitude\":19.85228157043457},{\"Name\":\"L1_208S\",\"Latitude\":52.147342681884766,\"Longitude\":20.735151290893555},{\"Name\":\"St_J\",\"Latitude\":51.65130233764648,\"Longitude\":20.407567977905273},{\"Name\":\"L1_238S\",\"Latitude\":52.13454818725586,\"Longitude\":20.696313858032227},{\"Name\":\"L4_712\",\"Latitude\":51.51926803588867,\"Longitude\":20.391935348510746},{\"Name\":\"L1_397\",\"Latitude\":52.066497802734375,\"Longitude\":20.49108505249023},{\"Name\":\"Zw_O114\",\"Latitude\":50.46900177001953,\"Longitude\":19.424983978271484},{\"Name\":\"L4_1789\",\"Latitude\":50.68482971191406,\"Longitude\":19.730127334594727},{\"Name\":\"L4_2103\",\"Latitude\":50.5839729309082,\"Longitude\":19.41291046142578},{\"Name\":\"L2_6D\",\"Latitude\":52.226314544677734,\"Longitude\":20.99247932434082},{\"Name\":\"SDT_C\",\"Latitude\":50.58155822753906,\"Longitude\":20.10987091064453},{\"Name\":\"L4_2009\",\"Latitude\":50.5905876159668,\"Longitude\":19.542190551757812},{\"Name\":\"L4_477\",\"Latitude\":51.729759216308594,\"Longitude\":20.416072845458984},{\"Name\":\"KO_R\",\"Latitude\":50.25720977783203,\"Longitude\":19.00650978088379},{\"Name\":\"L4_1743\",\"Latitude\":50.716678619384766,\"Longitude\":19.771486282348633},{\"Name\":\"KJw_Z\",\"Latitude\":50.23556900024414,\"Longitude\":19.075942993164062},{\"Name\":\"L4_2142\",\"Latitude\":50.55910110473633,\"Longitude\":19.37856674194336},{\"Name\":\"L4_1727\",\"Latitude\":50.723411560058594,\"Longitude\":19.789278030395508},{\"Name\":\"St_N\",\"Latitude\":51.643646240234375,\"Longitude\":20.405038833618164},{\"Name\":\"L4_610N\",\"Latitude\":51.61005783081055,\"Longitude\":20.399385452270508},{\"Name\":\"L447_62\",\"Latitude\":52.20878219604492,\"Longitude\":20.923337936401367},{\"Name\":\"L4_1108\",\"Latitude\":51.21698760986328,\"Longitude\":20.110050201416016},{\"Name\":\"Sd1_A1\",\"Latitude\":50.57584381103515,\"Longitude\":20.082202911376953},{\"Name\":\"LB_R1\",\"Latitude\":50.43123626708984,\"Longitude\":19.393125534057617},{\"Name\":\"Zw_D\",\"Latitude\":50.493045806884766,\"Longitude\":19.42133331298828},{\"Name\":\"DGHK_N\",\"Latitude\":50.32936477661133,\"Longitude\":19.25769424438477},{\"Name\":\"L1_2729N\",\"Latitude\":50.49269485473633,\"Longitude\":19.4216365814209},{\"Name\":\"DS_A\",\"Latitude\":50.30745315551758,\"Longitude\":19.28057098388672},{\"Name\":\"W1_A\",\"Latitude\":50.37321853637695,\"Longitude\":19.784204483032227},{\"Name\":\"GW_W\",\"Latitude\":50.58552932739258,\"Longitude\":19.45616149902344},{\"Name\":\"Kz_S3\",\"Latitude\":50.4731330871582,\"Longitude\":20.01102066040039},{\"Name\":\"L4_1369\",\"Latitude\":50.9876594543457,\"Longitude\":20.056243896484375},{\"Name\":\"KZ_D2\",\"Latitude\":50.256832122802734,\"Longitude\":19.06201934814453},{\"Name\":\"DZ_G11\",\"Latitude\":50.36912155151367,\"Longitude\":19.266571044921875},{\"Name\":\"L4_2086\",\"Latitude\":50.58705520629883,\"Longitude\":19.43714904785156},{\"Name\":\"Jz_C\",\"Latitude\":52.185943603515625,\"Longitude\":20.85173225402832},{\"Name\":\"Sk_D\",\"Latitude\":50.252655029296875,\"Longitude\":19.10706329345703},{\"Name\":\"SKz_S\",\"Latitude\":50.27712631225586,\"Longitude\":19.21988296508789},{\"Name\":\"L1_3076\",\"Latitude\":50.2913703918457,\"Longitude\":19.14320373535156},{\"Name\":\"L4_691\",\"Latitude\":51.53759765625,\"Longitude\":20.3934268951416},{\"Name\":\"L1_101S\",\"Latitude\":52.1926155090332,\"Longitude\":20.873043060302734},{\"Name\":\"Pr_K5\",\"Latitude\":52.164459228515625,\"Longitude\":20.787229537963867},{\"Name\":\"l139_bry_a\",\"Latitude\":50.252044677734375,\"Longitude\":18.99481201171875},{\"Name\":\"L1_237S\",\"Latitude\":52.134735107421875,\"Longitude\":20.696762084960938},{\"Name\":\"L4_2114\",\"Latitude\":50.57894515991211,\"Longitude\":19.400251388549805},{\"Name\":\"L4_73\",\"Latitude\":52.08014297485352,\"Longitude\":20.526052474975582},{\"Name\":\"LB_J125\",\"Latitude\":50.43072891235352,\"Longitude\":19.39212417602539},{\"Name\":\"L3_38LN\",\"Latitude\":52.21772766113281,\"Longitude\":20.95493507385254},{\"Name\":\"L1_2692\",\"Latitude\":50.518333435058594,\"Longitude\":19.389896392822266},{\"Name\":\"L570_15N\",\"Latitude\":50.72434997558594,\"Longitude\":19.79729652404785},{\"Name\":\"Zw_O110\",\"Latitude\":50.46942138671875,\"Longitude\":19.424795150756836},{\"Name\":\"Ssc_B\",\"Latitude\":50.220916748046875,\"Longitude\":18.999675750732425},{\"Name\":\"L4_1674\",\"Latitude\":50.74958801269531,\"Longitude\":19.852033615112305},{\"Name\":\"L4_968\",\"Latitude\":51.3265380859375,\"Longitude\":20.20038604736328},{\"Name\":\"L447_253\",\"Latitude\":52.12848281860352,\"Longitude\":20.6780948638916},{\"Name\":\"L1_2941\",\"Latitude\":50.35713577270508,\"Longitude\":19.25499153137207},{\"Name\":\"L4_108\",\"Latitude\":52.05242156982422,\"Longitude\":20.50576400756836},{\"Name\":\"BR_B\",\"Latitude\":51.79861068725586,\"Longitude\":20.4397029876709},{\"Name\":\"L447_117\",\"Latitude\":52.18656539916992,\"Longitude\":20.854816436767575},{\"Name\":\"L4_1180\",\"Latitude\":51.154090881347656,\"Longitude\":20.087474822998047},{\"Name\":\"L8_2745\",\"Latitude\":50.379913330078125,\"Longitude\":20.011672973632812},{\"Name\":\"L1_46S\",\"Latitude\":52.215049743652344,\"Longitude\":20.943979263305664},{\"Name\":\"Se_J\",\"Latitude\":51.95299530029297,\"Longitude\":20.46350860595703},{\"Name\":\"L4_307\",\"Latitude\":51.87882614135742,\"Longitude\":20.45137405395508},{\"Name\":\"L571_19N\",\"Latitude\":50.815650939941406,\"Longitude\":19.91908073425293},{\"Name\":\"OP_L\",\"Latitude\":51.35540008544922,\"Longitude\":20.228151321411133},{\"Name\":\"L4_1393\",\"Latitude\":50.967002868652344,\"Longitude\":20.04798698425293},{\"Name\":\"Cz_Z\",\"Latitude\":50.82317352294922,\"Longitude\":19.931509017944336},{\"Name\":\"SPł1_B\",\"Latitude\":50.26740646362305,\"Longitude\":19.128204345703125},{\"Name\":\"JO1_A\",\"Latitude\":50.34605407714844,\"Longitude\":19.632606506347656},{\"Name\":\"L1_2707N\",\"Latitude\":50.50857925415039,\"Longitude\":19.40178871154785},{\"Name\":\"Sp_B\",\"Latitude\":50.58876419067383,\"Longitude\":19.88475227355957},{\"Name\":\"L4_840\",\"Latitude\":51.4279670715332,\"Longitude\":20.2833194732666},{\"Name\":\"Str_B\",\"Latitude\":50.706398010253906,\"Longitude\":19.80474281311035},{\"Name\":\"L4_1917\",\"Latitude\":50.594581604003906,\"Longitude\":19.66770362854004},{\"Name\":\"Zw_H4\",\"Latitude\":50.47635269165039,\"Longitude\":19.423805236816406},{\"Name\":\"LC_T\",\"Latitude\":50.415164947509766,\"Longitude\":19.351137161254883},{\"Name\":\"Ps_G\",\"Latitude\":50.738380432128906,\"Longitude\":19.82900047302246},{\"Name\":\"B_B\",\"Latitude\":50.315765380859375,\"Longitude\":19.136024475097656},{\"Name\":\"L447_56\",\"Latitude\":52.210994720458984,\"Longitude\":20.930173873901367},{\"Name\":\"L4_1881\",\"Latitude\":50.606929779052734,\"Longitude\":19.715599060058594},{\"Name\":\"DZ_M\",\"Latitude\":50.367408752441406,\"Longitude\":19.265594482421875},{\"Name\":\"Zw_O4\",\"Latitude\":50.469215393066406,\"Longitude\":19.424524307250977},{\"Name\":\"L4_185\",\"Latitude\":51.986549377441406,\"Longitude\":20.48320579528809},{\"Name\":\"L4_438N\",\"Latitude\":51.76258850097656,\"Longitude\":20.431713104248047},{\"Name\":\"L1_2213\",\"Latitude\":50.50285339355469,\"Longitude\":19.40897750854492},{\"Name\":\"OP_N\",\"Latitude\":51.35420227050781,\"Longitude\":20.226577758789062},{\"Name\":\"L4_1655\",\"Latitude\":50.76255798339844,\"Longitude\":19.866527557373047},{\"Name\":\"Ch_Y\",\"Latitude\":50.39619064331055,\"Longitude\":19.94977378845215},{\"Name\":\"SPł1_L\",\"Latitude\":50.27172088623047,\"Longitude\":19.122900009155273},{\"Name\":\"GW_N\",\"Latitude\":50.584564208984375,\"Longitude\":19.466554641723633},{\"Name\":\"DGHK_H\",\"Latitude\":50.33955001831055,\"Longitude\":19.25798225402832},{\"Name\":\"St_M\",\"Latitude\":51.643680572509766,\"Longitude\":20.4051456451416},{\"Name\":\"Bo_D4\",\"Latitude\":50.26388168334961,\"Longitude\":19.46341323852539},{\"Name\":\"Id_R\",\"Latitude\":51.444862365722656,\"Longitude\":20.3043155670166},{\"Name\":\"DP1_J\",\"Latitude\":50.30484771728515,\"Longitude\":19.28706169128418},{\"Name\":\"WSD_K3\",\"Latitude\":52.2518424987793,\"Longitude\":21.053804397583008},{\"Name\":\"Sp_D\",\"Latitude\":50.594120025634766,\"Longitude\":19.88214683532715},{\"Name\":\"BR_D\",\"Latitude\":51.7896842956543,\"Longitude\":20.43915367126465},{\"Name\":\"sma_O\",\"Latitude\":50.259674072265625,\"Longitude\":19.27118492126465},{\"Name\":\"LA_E134\",\"Latitude\":50.454315185546875,\"Longitude\":19.420089721679688},{\"Name\":\"L160_2899N\",\"Latitude\":50.3875846862793,\"Longitude\":19.28946304321289},{\"Name\":\"Gr_P1\",\"Latitude\":52.1025390625,\"Longitude\":20.599292755126953},{\"Name\":\"Zw_H5\",\"Latitude\":50.477046966552734,\"Longitude\":19.423259735107425},{\"Name\":\"Tl_S\",\"Latitude\":50.42164611816406,\"Longitude\":19.99137306213379},{\"Name\":\"L4_384\",\"Latitude\":51.810977935791016,\"Longitude\":20.44062042236328},{\"Name\":\"O1_F\",\"Latitude\":50.27476501464844,\"Longitude\":19.56844139099121},{\"Name\":\"Rd_N\",\"Latitude\":51.47445297241211,\"Longitude\":20.369029998779297},{\"Name\":\"L4_1433\",\"Latitude\":50.93547439575195,\"Longitude\":20.021631240844727},{\"Name\":\"L4_1758\",\"Latitude\":50.70782470703125,\"Longitude\":19.751415252685547},{\"Name\":\"L573_33\",\"Latitude\":51.47226333618164,\"Longitude\":20.349828720092773},{\"Name\":\"L447_193\",\"Latitude\":52.15364074707031,\"Longitude\":20.754444122314453},{\"Name\":\"Zw_E3\",\"Latitude\":50.48260116577149,\"Longitude\":19.42280006408691},{\"Name\":\"Sd3_J2\",\"Latitude\":50.55941390991211,\"Longitude\":20.043651580810547},{\"Name\":\"L4_1806\",\"Latitude\":50.66830825805664,\"Longitude\":19.729034423828125},{\"Name\":\"LA_F111\",\"Latitude\":50.445159912109375,\"Longitude\":19.40828514099121},{\"Name\":\"Sd_E\",\"Latitude\":50.570945739746094,\"Longitude\":20.066469192504883},{\"Name\":\"WDC_J\",\"Latitude\":52.22815704345703,\"Longitude\":20.99950408935547},{\"Name\":\"SG_H1\",\"Latitude\":50.28252029418945,\"Longitude\":19.13368225097656},{\"Name\":\"L447_271\",\"Latitude\":52.120994567871094,\"Longitude\":20.655414581298828},{\"Name\":\"Ol_G\",\"Latitude\":51.10319137573242,\"Longitude\":20.06864547729492},{\"Name\":\"L1_2900D\",\"Latitude\":50.38744354248047,\"Longitude\":19.28853416442871},{\"Name\":\"SKz_F\",\"Latitude\":50.289329528808594,\"Longitude\":19.23251724243164},{\"Name\":\"L4_692\",\"Latitude\":51.537322998046875,\"Longitude\":20.393468856811523},{\"Name\":\"L4_499\",\"Latitude\":51.708492279052734,\"Longitude\":20.41425132751465},{\"Name\":\"L4_953\",\"Latitude\":51.33863830566406,\"Longitude\":20.21001243591309},{\"Name\":\"WP_H\",\"Latitude\":50.86025619506836,\"Longitude\":19.947999954223633},{\"Name\":\"Sd_G2\",\"Latitude\":50.567359924316406,\"Longitude\":20.05839157104492},{\"Name\":\"l139_bry_b\",\"Latitude\":50.251914978027344,\"Longitude\":18.99512481689453},{\"Name\":\"KZ_B2\",\"Latitude\":50.2564811706543,\"Longitude\":19.071033477783203},{\"Name\":\"L4_2128\",\"Latitude\":50.570213317871094,\"Longitude\":19.387264251708984},{\"Name\":\"L4_952N\",\"Latitude\":51.338623046875,\"Longitude\":20.21006965637207},{\"Name\":\"L4_1565\",\"Latitude\":50.83296203613281,\"Longitude\":19.93125343322754},{\"Name\":\"SG_R2\",\"Latitude\":50.27546691894531,\"Longitude\":19.119464874267575},{\"Name\":\"L4_1935\",\"Latitude\":50.59138488769531,\"Longitude\":19.64302635192871},{\"Name\":\"Ol_W\",\"Latitude\":51.09062194824219,\"Longitude\":20.068679809570312},{\"Name\":\"L8_2757\",\"Latitude\":50.37000274658203,\"Longitude\":20.014301300048828},{\"Name\":\"L4_1995\",\"Latitude\":50.595359802246094,\"Longitude\":19.560455322265625},{\"Name\":\"Gr_O4\",\"Latitude\":52.107425689697266,\"Longitude\":20.614643096923828},{\"Name\":\"L4_2085\",\"Latitude\":50.58709335327149,\"Longitude\":19.437633514404297},{\"Name\":\"WSD_K1\",\"Latitude\":52.25189208984375,\"Longitude\":21.053565979003903},{\"Name\":\"L1_2677N\",\"Latitude\":50.5319938659668,\"Longitude\":19.382604598999023},{\"Name\":\"L4_1145\",\"Latitude\":51.18414688110352,\"Longitude\":20.1025390625},{\"Name\":\"L4_197\",\"Latitude\":51.97602081298828,\"Longitude\":20.475345611572266},{\"Name\":\"L4_1000\",\"Latitude\":51.3004035949707,\"Longitude\":20.178279876708984},{\"Name\":\"Kn_E\",\"Latitude\":50.795997619628906,\"Longitude\":19.90070915222168},{\"Name\":\"WSD_J1\",\"Latitude\":52.25027084350586,\"Longitude\":21.048418045043945},{\"Name\":\"L4_731\",\"Latitude\":51.50257873535156,\"Longitude\":20.38288116455078},{\"Name\":\"L1_2869D\",\"Latitude\":50.39855194091797,\"Longitude\":19.32718276977539},{\"Name\":\"Kz_X\",\"Latitude\":50.46522903442383,\"Longitude\":20.006755828857425},{\"Name\":\"L4_91\",\"Latitude\":52.068748474121094,\"Longitude\":20.5115909576416},{\"Name\":\"L1_2637\",\"Latitude\":50.56492614746094,\"Longitude\":19.3619441986084},{\"Name\":\"L447_86\",\"Latitude\":52.19911193847656,\"Longitude\":20.893339157104492},{\"Name\":\"KZ_E\",\"Latitude\":50.25654220581055,\"Longitude\":19.06437873840332},{\"Name\":\"L4_1332\",\"Latitude\":51.01919937133789,\"Longitude\":20.068431854248047},{\"Name\":\"Ol_B\",\"Latitude\":51.10970306396485,\"Longitude\":20.06856155395508},{\"Name\":\"SKz_E\",\"Latitude\":50.28971099853515,\"Longitude\":19.232601165771484},{\"Name\":\"L4_1432\",\"Latitude\":50.9351921081543,\"Longitude\":20.021421432495117},{\"Name\":\"L4_516\",\"Latitude\":51.694190979003906,\"Longitude\":20.41370391845703},{\"Name\":\"SKz_R\",\"Latitude\":50.283103942871094,\"Longitude\":19.228015899658203},{\"Name\":\"LB_N\",\"Latitude\":50.43014144897461,\"Longitude\":19.392274856567383},{\"Name\":\"L4_168\",\"Latitude\":52.00042343139648,\"Longitude\":20.48845863342285},{\"Name\":\"Pl_D\",\"Latitude\":51.25348663330078,\"Longitude\":20.120990753173828},{\"Name\":\"Ps_B\",\"Latitude\":50.74199676513672,\"Longitude\":19.838401794433594},{\"Name\":\"L1_2983\",\"Latitude\":50.33560943603515,\"Longitude\":19.20758628845215},{\"Name\":\"L573_21\",\"Latitude\":51.46440505981445,\"Longitude\":20.336177825927734},{\"Name\":\"Wl_E\",\"Latitude\":52.20914459228515,\"Longitude\":20.923851013183594},{\"Name\":\"L4_456\",\"Latitude\":51.74758529663086,\"Longitude\":20.424484252929688},{\"Name\":\"L4_1266\",\"Latitude\":51.07847213745117,\"Longitude\":20.068714141845703},{\"Name\":\"L1_2971N\",\"Latitude\":50.34218978881836,\"Longitude\":19.222244262695312},{\"Name\":\"L4_2008\",\"Latitude\":50.59039306640625,\"Longitude\":19.54183578491211},{\"Name\":\"L4_1759\",\"Latitude\":50.70807266235352,\"Longitude\":19.751720428466797},{\"Name\":\"L1_2665N\",\"Latitude\":50.5418815612793,\"Longitude\":19.37800407409668},{\"Name\":\"Kzl_J\",\"Latitude\":50.30906677246094,\"Longitude\":19.385040283203125},{\"Name\":\"My_D\",\"Latitude\":50.5693244934082,\"Longitude\":19.346479415893555},{\"Name\":\"L4_530\",\"Latitude\":51.68098068237305,\"Longitude\":20.41313743591309},{\"Name\":\"L570_15\",\"Latitude\":50.72464370727539,\"Longitude\":19.797439575195312},{\"Name\":\"B_K4\",\"Latitude\":50.30609893798828,\"Longitude\":19.143930435180664},{\"Name\":\"L4_855N\",\"Latitude\":51.416351318359375,\"Longitude\":20.274755477905273},{\"Name\":\"L1_2707\",\"Latitude\":50.508827209472656,\"Longitude\":19.40147399902344},{\"Name\":\"OP_O\",\"Latitude\":51.354225158691406,\"Longitude\":20.226516723632812},{\"Name\":\"SMA_H\",\"Latitude\":50.26543045043945,\"Longitude\":19.26850700378418},{\"Name\":\"L4_901\",\"Latitude\":51.37834548950195,\"Longitude\":20.24919891357422},{\"Name\":\"OP_E\",\"Latitude\":51.36035919189453,\"Longitude\":20.233667373657227},{\"Name\":\"L4_2162\",\"Latitude\":50.54082107543945,\"Longitude\":19.378664016723633},{\"Name\":\"W1_E\",\"Latitude\":50.37376403808594,\"Longitude\":19.77812957763672},{\"Name\":\"l139_15\",\"Latitude\":50.25923156738281,\"Longitude\":18.999887466430664},{\"Name\":\"L4_1455\",\"Latitude\":50.91962814331055,\"Longitude\":20.00238800048828},{\"Name\":\"L4_886\",\"Latitude\":51.390750885009766,\"Longitude\":20.256120681762695},{\"Name\":\"OP_H\",\"Latitude\":51.36091995239258,\"Longitude\":20.23459243774414},{\"Name\":\"LA_E138\",\"Latitude\":50.45428085327149,\"Longitude\":19.42021942138672},{\"Name\":\"Se_S\",\"Latitude\":51.943756103515625,\"Longitude\":20.45875358581543},{\"Name\":\"KZ_J2\",\"Latitude\":50.25635528564453,\"Longitude\":19.068828582763672},{\"Name\":\"Wl_S\",\"Latitude\":52.20488739013672,\"Longitude\":20.9107666015625},{\"Name\":\"L4_1163\",\"Latitude\":51.16999435424805,\"Longitude\":20.095413208007812},{\"Name\":\"DP_C\",\"Latitude\":50.311065673828125,\"Longitude\":19.28732109069824},{\"Name\":\"WZD_U2\",\"Latitude\":52.218135833740234,\"Longitude\":20.955060958862305},{\"Name\":\"SDn_Z\",\"Latitude\":50.26495361328125,\"Longitude\":19.160381317138672},{\"Name\":\"fake3\",\"Latitude\":52.25852584838867,\"Longitude\":21.08523750305176},{\"Name\":\"Bo_B\",\"Latitude\":50.26459884643555,\"Longitude\":19.47495460510254},{\"Name\":\"WSD_K12\",\"Latitude\":52.252689361572266,\"Longitude\":21.054370880126953},{\"Name\":\"WSD_J2\",\"Latitude\":52.25018310546875,\"Longitude\":21.04770278930664},{\"Name\":\"Pr_G1\",\"Latitude\":52.169132232666016,\"Longitude\":20.801231384277344},{\"Name\":\"L160_2885\",\"Latitude\":50.39002990722656,\"Longitude\":19.30843162536621},{\"Name\":\"SDn_T\",\"Latitude\":50.26517868041992,\"Longitude\":19.169864654541016},{\"Name\":\"KO_J\",\"Latitude\":50.25680160522461,\"Longitude\":19.02595329284668},{\"Name\":\"Spł1_J\",\"Latitude\":50.27181243896485,\"Longitude\":19.123064041137695},{\"Name\":\"WZD_T\",\"Latitude\":52.21759796142578,\"Longitude\":20.954504013061523},{\"Name\":\"KZ_P\",\"Latitude\":50.25754165649414,\"Longitude\":19.04735565185547},{\"Name\":\"Gr_P3\",\"Latitude\":52.10243225097656,\"Longitude\":20.59937286376953},{\"Name\":\"L8_2744\",\"Latitude\":50.37967300415039,\"Longitude\":20.011934280395508},{\"Name\":\"L447_42\",\"Latitude\":52.21451950073242,\"Longitude\":20.951416015625},{\"Name\":\"L1_2637N\",\"Latitude\":50.56478500366211,\"Longitude\":19.362390518188477},{\"Name\":\"L1_46SN\",\"Latitude\":52.21515655517578,\"Longitude\":20.94453811645508},{\"Name\":\"DW_P\",\"Latitude\":50.30321502685547,\"Longitude\":19.314407348632812},{\"Name\":\"Kzl_C\",\"Latitude\":50.30728912353515,\"Longitude\":19.37753677368164},{\"Name\":\"L8_2719\",\"Latitude\":50.40225982666016,\"Longitude\":20.007627487182617},{\"Name\":\"L4_1788\",\"Latitude\":50.68452835083008,\"Longitude\":19.73006248474121},{\"Name\":\"St_O\",\"Latitude\":51.64239883422851,\"Longitude\":20.40457534790039},{\"Name\":\"Ch_B\",\"Latitude\":50.39609146118164,\"Longitude\":19.943361282348633},{\"Name\":\"Zw_G2\",\"Latitude\":50.47931671142578,\"Longitude\":19.423397064208984},{\"Name\":\"L1_341\",\"Latitude\":52.0909309387207,\"Longitude\":20.564678192138672},{\"Name\":\"WDC_S\",\"Latitude\":52.22919845581055,\"Longitude\":21.005661010742188},{\"Name\":\"SKz_O\",\"Latitude\":50.28304672241211,\"Longitude\":19.228111267089844},{\"Name\":\"Zw_P4\",\"Latitude\":50.46293640136719,\"Longitude\":19.425138473510746},{\"Name\":\"L4_1898\",\"Latitude\":50.60037612915039,\"Longitude\":19.694326400756836},{\"Name\":\"L4_74\",\"Latitude\":52.07999420166016,\"Longitude\":20.525882720947266},{\"Name\":\"Ps_L\",\"Latitude\":50.734588623046875,\"Longitude\":19.819129943847656},{\"Name\":\"L4_1587\",\"Latitude\":50.81566619873047,\"Longitude\":19.916954040527344},{\"Name\":\"KO_G14\",\"Latitude\":50.25668716430664,\"Longitude\":19.025192260742188},{\"Name\":\"Zw_E1\",\"Latitude\":50.482025146484375,\"Longitude\":19.42292594909668},{\"Name\":\"L4_1087\",\"Latitude\":51.23649978637695,\"Longitude\":20.112613677978516},{\"Name\":\"L572_25N\",\"Latitude\":50.82982635498047,\"Longitude\":19.92843246459961},{\"Name\":\"KO_G18\",\"Latitude\":50.25659942626953,\"Longitude\":19.025175094604492},{\"Name\":\"DS_Q\",\"Latitude\":50.311866760253906,\"Longitude\":19.264936447143555},{\"Name\":\"L4_1742\",\"Latitude\":50.71648406982422,\"Longitude\":19.771095275878903},{\"Name\":\"L4_2183\",\"Latitude\":50.52513885498047,\"Longitude\":19.385711669921875},{\"Name\":\"L4_90N\",\"Latitude\":52.068729400634766,\"Longitude\":20.511674880981445},{\"Name\":\"WP_R\",\"Latitude\":50.84308242797851,\"Longitude\":19.939151763916016},{\"Name\":\"St_A\",\"Latitude\":51.657596588134766,\"Longitude\":20.40947532653809},{\"Name\":\"L4_1936\",\"Latitude\":50.591346740722656,\"Longitude\":19.642576217651367},{\"Name\":\"L1_382\",\"Latitude\":52.07266998291016,\"Longitude\":20.50977325439453},{\"Name\":\"L4_1842\",\"Latitude\":50.637359619140625,\"Longitude\":19.73816299438477},{\"Name\":\"L4_1295\",\"Latitude\":51.05291748046875,\"Longitude\":20.0687198638916},{\"Name\":\"L4_544\",\"Latitude\":51.66926574707031,\"Longitude\":20.4126033782959},{\"Name\":\"WP_E\",\"Latitude\":50.860721588134766,\"Longitude\":19.947994232177734},{\"Name\":\"St_Z\",\"Latitude\":51.63555145263672,\"Longitude\":20.4024658203125},{\"Name\":\"L1_2693N\",\"Latitude\":50.518280029296875,\"Longitude\":19.389873504638672},{\"Name\":\"SKz_C\",\"Latitude\":50.2894172668457,\"Longitude\":19.232149124145508},{\"Name\":\"L4_500\",\"Latitude\":51.708213806152344,\"Longitude\":20.414304733276367},{\"Name\":\"DG_O_12\",\"Latitude\":50.33237075805664,\"Longitude\":19.171558380126953},{\"Name\":\"DW_C\",\"Latitude\":50.303768157958984,\"Longitude\":19.29443359375},{\"Name\":\"Wl_D\",\"Latitude\":52.209110260009766,\"Longitude\":20.923873901367188},{\"Name\":\"LA_E136\",\"Latitude\":50.45430374145508,\"Longitude\":19.420150756835938},{\"Name\":\"DZ_H\",\"Latitude\":50.37980270385742,\"Longitude\":19.27527236938477},{\"Name\":\"DW_M8\",\"Latitude\":50.303131103515625,\"Longitude\":19.3110294342041},{\"Name\":\"SKz_A\",\"Latitude\":50.292945861816406,\"Longitude\":19.237110137939453},{\"Name\":\"Kr_J\",\"Latitude\":52.029083251953125,\"Longitude\":20.498096466064453},{\"Name\":\"WP_G\",\"Latitude\":50.86026763916016,\"Longitude\":19.947940826416016},{\"Name\":\"L3_52\",\"Latitude\":52.2130012512207,\"Longitude\":20.937055587768555},{\"Name\":\"L4_2022\",\"Latitude\":50.584022521972656,\"Longitude\":19.524845123291016},{\"Name\":\"WP_F\",\"Latitude\":50.86027526855469,\"Longitude\":19.94785499572754},{\"Name\":\"L4_2182\",\"Latitude\":50.52485656738281,\"Longitude\":19.386091232299805},{\"Name\":\"L8_2731\",\"Latitude\":50.392303466796875,\"Longitude\":20.01173210144043},{\"Name\":\"Zw_A\",\"Latitude\":50.49309921264648,\"Longitude\":19.42152214050293},{\"Name\":\"L160_2853\",\"Latitude\":50.40867233276367,\"Longitude\":19.339120864868164},{\"Name\":\"Id_L\",\"Latitude\":51.450218200683594,\"Longitude\":20.313234329223633},{\"Name\":\"DP1_H3\",\"Latitude\":50.30485534667969,\"Longitude\":19.287128448486328},{\"Name\":\"Zw_O106\",\"Latitude\":50.47013854980469,\"Longitude\":19.42457389831543},{\"Name\":\"L4_1196\",\"Latitude\":51.140869140625,\"Longitude\":20.08082389831543},{\"Name\":\"L1_2650N\",\"Latitude\":50.55528259277344,\"Longitude\":19.371829986572266},{\"Name\":\"SDn_R\",\"Latitude\":50.26527404785156,\"Longitude\":19.16984748840332},{\"Name\":\"L4_1511N\",\"Latitude\":50.87864685058594,\"Longitude\":19.95709800720215},{\"Name\":\"Kz_S5\",\"Latitude\":50.4731559753418,\"Longitude\":20.01091766357422},{\"Name\":\"DS_B\",\"Latitude\":50.307411193847656,\"Longitude\":19.280555725097656},{\"Name\":\"KO_M6\",\"Latitude\":50.257225036621094,\"Longitude\":19.019386291503903},{\"Name\":\"L4_1432N\",\"Latitude\":50.93545150756836,\"Longitude\":20.02168655395508},{\"Name\":\"KO_N2\",\"Latitude\":50.25769805908203,\"Longitude\":19.014856338500977},{\"Name\":\"Gr_M2\",\"Latitude\":52.10973358154297,\"Longitude\":20.620834350585938},{\"Name\":\"L1_3037\",\"Latitude\":50.32543182373047,\"Longitude\":19.13958740234375},{\"Name\":\"L4_261\",\"Latitude\":51.92060852050781,\"Longitude\":20.451860427856445},{\"Name\":\"L4_634\",\"Latitude\":51.58927154541016,\"Longitude\":20.397693634033203},{\"Name\":\"L4_1162\",\"Latitude\":51.16970443725586,\"Longitude\":20.09533309936523},{\"Name\":\"B_E6\",\"Latitude\":50.31094741821289,\"Longitude\":19.13995933532715},{\"Name\":\"L4_2119\",\"Latitude\":50.57661819458008,\"Longitude\":19.396100997924805},{\"Name\":\"L8_2374\",\"Latitude\":50.38896942138672,\"Longitude\":20.01178741455078},{\"Name\":\"Pr_L5\",\"Latitude\":52.16169357299805,\"Longitude\":20.778806686401367},{\"Name\":\"Kr_G\",\"Latitude\":52.030025482177734,\"Longitude\":20.49823760986328},{\"Name\":\"Kr_H\",\"Latitude\":52.02931213378906,\"Longitude\":20.49806785583496},{\"Name\":\"KO_M4\",\"Latitude\":50.25727081298828,\"Longitude\":19.01940536499023},{\"Name\":\"DS_U\",\"Latitude\":50.311710357666016,\"Longitude\":19.265668869018555},{\"Name\":\"Kz_F7\",\"Latitude\":50.479393005371094,\"Longitude\":20.014358520507812},{\"Name\":\"Ps_O\",\"Latitude\":50.73455047607422,\"Longitude\":19.81857681274414},{\"Name\":\"L4_2206\",\"Latitude\":50.50699996948242,\"Longitude\":19.40397834777832},{\"Name\":\"Pr_L4\",\"Latitude\":52.16214370727539,\"Longitude\":20.78046607971191},{\"Name\":\"Pr_H7\",\"Latitude\":52.16609573364258,\"Longitude\":20.791690826416016},{\"Name\":\"L3_56L\",\"Latitude\":52.21106719970703,\"Longitude\":20.930219650268555},{\"Name\":\"DZ_U102\",\"Latitude\":50.355323791503906,\"Longitude\":19.257518768310547},{\"Name\":\"Id_J\",\"Latitude\":51.45039367675781,\"Longitude\":20.31326675415039},{\"Name\":\"SG_N7\",\"Latitude\":50.27824783325195,\"Longitude\":19.124433517456055},{\"Name\":\"DP_A\",\"Latitude\":50.31761169433594,\"Longitude\":19.287389755249023},{\"Name\":\"L572_59\",\"Latitude\":50.81331634521485,\"Longitude\":19.891523361206055},{\"Name\":\"L8_2722\",\"Latitude\":50.40085983276367,\"Longitude\":20.00802421569824},{\"Name\":\"DZ_J\",\"Latitude\":50.367225646972656,\"Longitude\":19.264991760253903},{\"Name\":\"Ps_E\",\"Latitude\":50.7386589050293,\"Longitude\":19.82944107055664},{\"Name\":\"L1_2868D\",\"Latitude\":50.39823532104492,\"Longitude\":19.32693862915039},{\"Name\":\"DTA_B\",\"Latitude\":50.330528259277344,\"Longitude\":19.373632431030273},{\"Name\":\"L4_1841\",\"Latitude\":50.63764572143555,\"Longitude\":19.73807716369629},{\"Name\":\"Sl_E1\",\"Latitude\":50.29420852661133,\"Longitude\":19.375410079956055},{\"Name\":\"Zw_O108\",\"Latitude\":50.46941757202149,\"Longitude\":19.424724578857425},{\"Name\":\"L138_282\",\"Latitude\":50.257774353027344,\"Longitude\":19.08342170715332},{\"Name\":\"L4_1827\",\"Latitude\":50.650203704833984,\"Longitude\":19.734699249267575},{\"Name\":\"L4_276\",\"Latitude\":51.90683364868164,\"Longitude\":20.451799392700195},{\"Name\":\"L447_238\",\"Latitude\":52.134464263916016,\"Longitude\":20.696346282958984},{\"Name\":\"L447_116\",\"Latitude\":52.18632507324219,\"Longitude\":20.85421562194824},{\"Name\":\"Se_G\",\"Latitude\":51.953731536865234,\"Longitude\":20.463706970214844},{\"Name\":\"Gr_H14\",\"Latitude\":52.11297225952149,\"Longitude\":20.631017684936523},{\"Name\":\"LB_R3\",\"Latitude\":50.43059921264648,\"Longitude\":19.392230987548828},{\"Name\":\"KZ_M\",\"Latitude\":50.25737380981445,\"Longitude\":19.054603576660156},{\"Name\":\"L1_60SN\",\"Latitude\":52.212158203125,\"Longitude\":20.933195114135746},{\"Name\":\"GW_G\",\"Latitude\":50.58364486694336,\"Longitude\":19.47561836242676},{\"Name\":\"Bo_F7\",\"Latitude\":50.26422882080078,\"Longitude\":19.456134796142575},{\"Name\":\"L572_41N\",\"Latitude\":50.81991195678711,\"Longitude\":19.914588928222656},{\"Name\":\"Kz_A\",\"Latitude\":50.48684310913086,\"Longitude\":20.017333984375},{\"Name\":\"Ol_M\",\"Latitude\":51.096771240234375,\"Longitude\":20.068662643432617},{\"Name\":\"sma_P\",\"Latitude\":50.25962829589844,\"Longitude\":19.271060943603516},{\"Name\":\"Zw_H7\",\"Latitude\":50.47705078125,\"Longitude\":19.423189163208008},{\"Name\":\"L3_46LN\",\"Latitude\":52.215110778808594,\"Longitude\":20.94454765319824},{\"Name\":\"Tl_A\",\"Latitude\":50.43759536743164,\"Longitude\":19.995115280151367},{\"Name\":\"JO1_D\",\"Latitude\":50.34454345703125,\"Longitude\":19.627365112304688},{\"Name\":\"KO_E16\",\"Latitude\":50.25652313232422,\"Longitude\":19.026838302612305},{\"Name\":\"DZ_C13\",\"Latitude\":50.37458038330078,\"Longitude\":19.270841598510746},{\"Name\":\"L1_3037N\",\"Latitude\":50.32501602172851,\"Longitude\":19.13902473449707},{\"Name\":\"Gr_H11\",\"Latitude\":52.112979888916016,\"Longitude\":20.630311965942383},{\"Name\":\"L2_16DN\",\"Latitude\":52.24124526977539,\"Longitude\":21.041996002197266},{\"Name\":\"L4_1950N\",\"Latitude\":50.59297561645508,\"Longitude\":19.62265396118164},{\"Name\":\"L4_854\",\"Latitude\":51.41633224487305,\"Longitude\":20.274810791015625},{\"Name\":\"Zw_M\",\"Latitude\":50.47031784057617,\"Longitude\":19.4241943359375},{\"Name\":\"L1_340N\",\"Latitude\":52.09089660644531,\"Longitude\":20.564699172973633},{\"Name\":\"B_K2\",\"Latitude\":50.30582046508789,\"Longitude\":19.144012451171875},{\"Name\":\"KZ_D1\",\"Latitude\":50.25688552856445,\"Longitude\":19.062028884887695},{\"Name\":\"SDn1_H\",\"Latitude\":50.265625,\"Longitude\":19.180585861206055},{\"Name\":\"Bo_K\",\"Latitude\":50.26627349853515,\"Longitude\":19.444103240966797},{\"Name\":\"L3_52N\",\"Latitude\":52.21319580078125,\"Longitude\":20.937469482421875},{\"Name\":\"LA_E128\",\"Latitude\":50.45438003540039,\"Longitude\":19.41988182067871},{\"Name\":\"Id_T5\",\"Latitude\":51.44490432739258,\"Longitude\":20.304115295410156},{\"Name\":\"L4_476N\",\"Latitude\":51.7297477722168,\"Longitude\":20.416135787963867},{\"Name\":\"WDC_F\",\"Latitude\":52.22798538208008,\"Longitude\":20.999624252319336},{\"Name\":\"L4_197N\",\"Latitude\":51.97576522827149,\"Longitude\":20.47514915466309},{\"Name\":\"Gr_N3\",\"Latitude\":52.10830307006836,\"Longitude\":20.617088317871097},{\"Name\":\"WDC_D\",\"Latitude\":52.22785568237305,\"Longitude\":20.99967384338379},{\"Name\":\"LB_Q125\",\"Latitude\":50.436180114746094,\"Longitude\":19.39845848083496},{\"Name\":\"Ch1_G\",\"Latitude\":50.39644241333008,\"Longitude\":19.93463134765625},{\"Name\":\"WGT_A\",\"Latitude\":52.19553756713867,\"Longitude\":20.853647232055664},{\"Name\":\"LC_U\",\"Latitude\":50.41511154174805,\"Longitude\":19.35118865966797},{\"Name\":\"fake6\",\"Latitude\":52.25847625732422,\"Longitude\":21.084278106689453},{\"Name\":\"Kz_G6\",\"Latitude\":50.47901916503906,\"Longitude\":20.01466178894043},{\"Name\":\"WSD_K8\",\"Latitude\":52.25276565551758,\"Longitude\":21.054996490478516},{\"Name\":\"SG_U2\",\"Latitude\":50.273338317871094,\"Longitude\":19.115741729736328},{\"Name\":\"l137_ktc_u2\",\"Latitude\":50.26433181762695,\"Longitude\":18.98784065246582},{\"Name\":\"DZ_N6\",\"Latitude\":50.36557388305664,\"Longitude\":19.264135360717773},{\"Name\":\"Ch_D\",\"Latitude\":50.39594268798828,\"Longitude\":19.94334602355957},{\"Name\":\"L160_2854\",\"Latitude\":50.40810775756836,\"Longitude\":19.33910369873047},{\"Name\":\"B_R\",\"Latitude\":50.30105972290039,\"Longitude\":19.144956588745117},{\"Name\":\"L4_982\",\"Latitude\":51.31473922729492,\"Longitude\":20.19093894958496},{\"Name\":\"L1_2952N\",\"Latitude\":50.35163116455078,\"Longitude\":19.2434024810791},{\"Name\":\"DS_E\",\"Latitude\":50.309200286865234,\"Longitude\":19.274538040161133},{\"Name\":\"St_F\",\"Latitude\":51.65038299560547,\"Longitude\":20.407018661499023},{\"Name\":\"L1_368N\",\"Latitude\":52.07931900024414,\"Longitude\":20.529800415039062}]");
}),
"[project]/src/lib/simrail/staticSignals.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "STATIC_SIGNALS",
    ()=>STATIC_SIGNALS,
    "lookupStaticSignal",
    ()=>lookupStaticSignal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$data$2f$signals$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/simrail/data/signals.json.[json].cjs [app-ssr] (ecmascript)");
;
const RAW = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$data$2f$signals$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"];
const STATIC_SIGNALS = RAW.map((s)=>({
        name: s.Name,
        position: {
            lat: s.Latitude,
            lng: s.Longitude
        },
        isMainline: s.Name.startsWith('L')
    }));
const BY_NAME = new Map(STATIC_SIGNALS.map((s)=>[
        s.name,
        s.position
    ]));
function lookupStaticSignal(name) {
    return BY_NAME.get(name) ?? null;
}
}),
"[project]/src/lib/simrail/signals.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ASPECT_META",
    ()=>ASPECT_META,
    "ASPECT_SEVERITY",
    ()=>ASPECT_SEVERITY,
    "VMAX_SENTINEL",
    ()=>VMAX_SENTINEL,
    "aspectFromSpeed",
    ()=>aspectFromSpeed,
    "aspectText",
    ()=>aspectText,
    "deriveSignals",
    ()=>deriveSignals,
    "formatIndicatedSpeed",
    ()=>formatIndicatedSpeed,
    "parseSignalRef",
    ()=>parseSignalRef,
    "speedLimitFromRaw",
    ()=>speedLimitFromRaw
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$geo$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/simrail/geo.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$staticSignals$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/simrail/staticSignals.ts [app-ssr] (ecmascript)");
;
;
const VMAX_SENTINEL = 32767;
function aspectFromSpeed(rawSpeed) {
    if (rawSpeed === null || rawSpeed === undefined || !Number.isFinite(rawSpeed)) return 'unknown';
    if (rawSpeed === VMAX_SENTINEL) return 'clear';
    if (rawSpeed <= 0) return 'stop';
    if (rawSpeed <= 40) return 'limit40';
    if (rawSpeed === 50) return 'limit50';
    if (rawSpeed <= 60) return 'limit60';
    if (rawSpeed <= 100) return 'limit100';
    if (rawSpeed <= 130) return 'limit130';
    return 'unknown';
}
const ASPECT_SEVERITY = {
    stop: 0,
    limit40: 1,
    limit50: 2,
    limit60: 3,
    limit100: 4,
    limit130: 5,
    clear: 6,
    unknown: 7
};
function speedLimitFromRaw(rawSpeed) {
    if (rawSpeed === null || rawSpeed === undefined) return null;
    if (rawSpeed === VMAX_SENTINEL) return null;
    return rawSpeed;
}
const ASPECT_META = {
    clear: {
        label: 'Clear',
        color: '#22c55e'
    },
    limit130: {
        label: '130 km/h',
        color: '#a3e635'
    },
    limit100: {
        label: '100 km/h',
        color: '#84cc16'
    },
    limit60: {
        label: '60 km/h',
        color: '#eab308'
    },
    limit50: {
        label: '50 km/h',
        color: '#f59e0b'
    },
    limit40: {
        label: '40 km/h',
        color: '#f97316'
    },
    stop: {
        label: 'Stop',
        color: '#ef4444'
    },
    unknown: {
        label: 'Unknown',
        color: '#71717a'
    }
};
function aspectText(aspect, t) {
    const map = {
        clear: [
            t.signal.clear,
            t.signal.clearDesc
        ],
        limit130: [
            t.signal.limit130,
            t.signal.limit130Desc
        ],
        limit100: [
            t.signal.limit100,
            t.signal.limit100Desc
        ],
        limit60: [
            t.signal.limit60,
            t.signal.limit60Desc
        ],
        limit50: [
            t.signal.limit50,
            t.signal.limit50Desc
        ],
        limit40: [
            t.signal.limit40,
            t.signal.limit40Desc
        ],
        stop: [
            t.signal.stop,
            t.signal.stopDesc
        ],
        unknown: [
            t.signal.unknown,
            t.signal.unknownDesc
        ]
    };
    const [label, description] = map[aspect];
    return {
        label,
        description,
        color: ASPECT_META[aspect].color
    };
}
function parseSignalRef(signalInFront, distance, rawSpeed) {
    if (!signalInFront) return null;
    const label = signalInFront.split('@')[0] ?? signalInFront;
    return {
        id: signalInFront,
        label,
        distance: Number.isFinite(distance ?? NaN) ? distance : null,
        rawSpeed: rawSpeed ?? null,
        aspect: aspectFromSpeed(rawSpeed),
        speedLimit: speedLimitFromRaw(rawSpeed)
    };
}
function deriveSignals(trains) {
    const byId = new Map();
    for (const train of trains){
        const ref = train.nextSignal;
        if (!ref) continue;
        const existing = byId.get(ref.id);
        if (existing?.positionSource === 'real') continue;
        if (existing && (existing.distance ?? Infinity) <= (ref.distance ?? Infinity)) {
            continue;
        }
        const real = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$staticSignals$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["lookupStaticSignal"])(ref.label);
        let position = real;
        let positionSource = real ? 'real' : null;
        if (!position && train.bearing !== null && ref.distance !== null && (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$geo$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isValidPosition"])(train.position)) {
            position = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$geo$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["projectPoint"])(train.position, train.bearing, ref.distance);
            positionSource = 'estimated';
        }
        byId.set(ref.id, {
            id: ref.id,
            label: ref.label,
            aspect: ref.aspect,
            speedLimit: ref.speedLimit,
            position,
            positionSource,
            observedByTrainId: train.id,
            observedByTrainNumber: train.number,
            distance: ref.distance
        });
    }
    return [
        ...byId.values()
    ];
}
function formatIndicatedSpeed(rawSpeed, t) {
    if (rawSpeed === null || rawSpeed === undefined) return '—';
    if (rawSpeed === VMAX_SENTINEL) return t ? t.signal.vmax : 'Vmax';
    if (rawSpeed <= 0) return t ? t.signal.stop : 'Stop';
    return `${Math.round(rawSpeed)} km/h`;
}
}),
"[project]/src/components/signals/Semaphore.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Semaphore",
    ()=>Semaphore,
    "SemaphoreDot",
    ()=>SemaphoreDot
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$signals$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/simrail/signals.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
const LAMP_ON = {
    green: 'rgb(0, 255, 128)',
    orange: 'rgb(255, 150, 0)',
    red: 'rgb(255, 0, 0)',
    white: 'rgb(255, 255, 255)'
};
const LAMP_GLOW = {
    green: 'rgba(0, 255, 128, 0.6)',
    orange: 'rgba(255, 150, 0, 0.6)',
    red: 'rgba(255, 0, 0, 0.6)',
    white: 'rgba(255, 255, 255, 0.6)'
};
/** Unlit lamp colour, as decoded from the reference markup. */ const LAMP_OFF = 'rgb(58, 58, 58)';
const DARK = {
    lit: false
};
/**
 * Fixed position → colour, top to bottom, per enkol.pl: green, orange, red,
 * orange, matte-white. Position 5 (white) is for shunting/substitute signals
 * outside this app's scope, so it never lights up below.
 */ const ASPECT_LAMPS = {
    // Position 3 (red) — the one directly confirmed data point.
    stop: [
        DARK,
        DARK,
        {
            lit: true,
            color: 'red'
        },
        DARK,
        DARK
    ],
    // Position 4, the *lower* orange (next to red) — kept visually distinct
    // from, and more severe-reading than, the upper-orange 100 case below.
    limit40: [
        DARK,
        DARK,
        DARK,
        {
            lit: true,
            color: 'orange'
        },
        DARK
    ],
    // No distinct cited pattern for 50 — grouped with 60 (see module note).
    limit50: [
        DARK,
        {
            lit: true,
            color: 'orange'
        },
        DARK,
        {
            lit: true,
            color: 'orange'
        },
        DARK
    ],
    // Both oranges together — a real PKP pattern (S9's "100 now, stop next"),
    // reused here as a distinct middle step between the 40 and 100 aspects.
    limit60: [
        DARK,
        {
            lit: true,
            color: 'orange'
        },
        DARK,
        {
            lit: true,
            color: 'orange'
        },
        DARK
    ],
    // Position 2, the upper orange (next to green) — matches S7 "100 now, 100
    // still at the next signal", the plain no-preview 100 case.
    limit100: [
        DARK,
        {
            lit: true,
            color: 'orange'
        },
        DARK,
        DARK,
        DARK
    ],
    // Blinking green — S3's real meaning is "top speed now, a reduction is
    // coming at the next signal", which is exactly what a 130 reading (below
    // most lines' unrestricted Vmax) implies without data on that next signal.
    limit130: [
        {
            lit: true,
            color: 'green',
            blinking: true
        },
        DARK,
        DARK,
        DARK,
        DARK
    ],
    // Steady green alone — S2, "largest permitted speed", cited directly.
    clear: [
        {
            lit: true,
            color: 'green'
        },
        DARK,
        DARK,
        DARK,
        DARK
    ],
    unknown: [
        DARK,
        DARK,
        DARK,
        DARK,
        DARK
    ]
};
/** Chamber geometry in reference px — copied from the decoded markup's inline styles. */ const LENSES = [
    {
        bg: '/semaphore/lamp-top.svg',
        height: 78,
        colorTop: 25
    },
    {
        bg: '/semaphore/lamp-middle.svg',
        height: 60,
        colorTop: 12
    },
    {
        bg: '/semaphore/lamp-middle.svg',
        height: 60,
        colorTop: 12
    },
    {
        bg: '/semaphore/lamp-middle.svg',
        height: 60,
        colorTop: 12
    },
    {
        bg: '/semaphore/lamp-bottom.svg',
        height: 78,
        colorTop: 16
    }
];
const REF_WIDTH = 100;
const REF_LAMP = 40;
const REF_LEFT = 30;
const SIZES = {
    sm: 40,
    md: 66,
    lg: 96,
    xl: 128
};
function Semaphore({ aspect, label, size = 'md', className }) {
    const positions = ASPECT_LAMPS[aspect];
    const scale = SIZES[size] / REF_WIDTH;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('flex flex-col items-center gap-1.5', className),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "table",
                style: {
                    margin: '0 auto'
                },
                role: "img",
                "aria-label": `Semaphore showing ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$signals$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ASPECT_META"][aspect].label}`,
                children: LENSES.map((lens, index)=>{
                    const state = positions[index];
                    const on = state.lit && state.color;
                    const color = on ? LAMP_ON[state.color] : LAMP_OFF;
                    const glow = on ? LAMP_GLOW[state.color] : 'transparent';
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "signal-lens",
                        style: {
                            '--width': `${REF_WIDTH * scale}px`,
                            '--height': `${lens.height * scale}px`
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "signal-lens-bg",
                                style: {
                                    backgroundImage: `url(${lens.bg})`
                                }
                            }, void 0, false, {
                                fileName: "[project]/src/components/signals/Semaphore.tsx",
                                lineNumber: 162,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                className: "signal-lens-color",
                                style: {
                                    '--top': `${lens.colorTop * scale}px`,
                                    '--left': `${REF_LEFT * scale}px`,
                                    '--width': `${REF_LAMP * scale}px`,
                                    '--height': `${REF_LAMP * scale}px`
                                },
                                initial: false,
                                animate: {
                                    backgroundColor: color,
                                    // A zero-radius, transparent shadow rather than the literal
                                    // string `'none'` — both `color` and this stay numeric/color
                                    // values the whole time, so framer-motion actually tweens
                                    // the glow up and down instead of snapping it on the last
                                    // frame the way an interpolation into `'none'` would.
                                    boxShadow: on ? `0 0 ${10 * scale}px ${glow}` : `0 0 0px transparent`,
                                    opacity: state.lit && state.blinking ? [
                                        1,
                                        0.3,
                                        1
                                    ] : 1
                                },
                                transition: state.lit && state.blinking ? {
                                    duration: 1.3,
                                    repeat: Infinity,
                                    ease: 'easeInOut'
                                } : {
                                    duration: 0.45,
                                    ease: 'easeInOut'
                                }
                            }, void 0, false, {
                                fileName: "[project]/src/components/signals/Semaphore.tsx",
                                lineNumber: 163,
                                columnNumber: 15
                            }, this)
                        ]
                    }, index, true, {
                        fileName: "[project]/src/components/signals/Semaphore.tsx",
                        lineNumber: 152,
                        columnNumber: 13
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/src/components/signals/Semaphore.tsx",
                lineNumber: 139,
                columnNumber: 7
            }, this),
            label && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "max-w-[11rem] truncate font-mono text-[10px] tracking-tight text-muted-foreground",
                children: label
            }, void 0, false, {
                fileName: "[project]/src/components/signals/Semaphore.tsx",
                lineNumber: 196,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/signals/Semaphore.tsx",
        lineNumber: 138,
        columnNumber: 5
    }, this);
}
function SemaphoreDot({ aspect, className }) {
    const meta = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$signals$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ASPECT_META"][aspect];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('relative inline-flex h-2.5 w-2.5 shrink-0', className),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "absolute inset-0 rounded-full",
                style: {
                    backgroundColor: meta.color,
                    boxShadow: `0 0 8px ${meta.color}`
                }
            }, void 0, false, {
                fileName: "[project]/src/components/signals/Semaphore.tsx",
                lineNumber: 215,
                columnNumber: 7
            }, this),
            aspect === 'stop' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "absolute inset-0 animate-pulse-ring rounded-full",
                style: {
                    backgroundColor: meta.color
                }
            }, void 0, false, {
                fileName: "[project]/src/components/signals/Semaphore.tsx",
                lineNumber: 220,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/signals/Semaphore.tsx",
        lineNumber: 214,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/lib/simrail/data/railcars.json.[json].cjs [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {

module.exports = JSON.parse("[{\"id\":\"E186-134\",\"apiName\":\"Traxx/E186-134\",\"requiredDlcId\":null,\"railcarType\":\"LOCOMOTIVE\",\"typeIdentifier\":\"F140MS\",\"designation\":\"E186\",\"producer\":\"Bombardier\",\"yearsOfProduction\":\"2005-2019\",\"weight\":84,\"length\":18.9,\"width\":3,\"maxSpeed\":140},{\"id\":\"E186-929\",\"apiName\":\"Traxx/E186-929\",\"requiredDlcId\":null,\"railcarType\":\"LOCOMOTIVE\",\"typeIdentifier\":\"F140MS\",\"designation\":\"E186\",\"producer\":\"Bombardier\",\"yearsOfProduction\":\"2005-2019\",\"weight\":84,\"length\":18.9,\"width\":3,\"maxSpeed\":140},{\"id\":\"E6ACTa-014\",\"apiName\":\"Dragon2/E6ACTa-014\",\"requiredDlcId\":null,\"railcarType\":\"LOCOMOTIVE\",\"typeIdentifier\":\"E6ACTa\",\"designation\":\"ET25\",\"producer\":\"Newag\",\"yearsOfProduction\":\"2018-Present\",\"weight\":120,\"length\":20.5,\"width\":3,\"maxSpeed\":120},{\"id\":\"E6ACTa-016\",\"apiName\":\"Dragon2/E6ACTa-016\",\"requiredDlcId\":null,\"railcarType\":\"LOCOMOTIVE\",\"typeIdentifier\":\"E6ACTa\",\"designation\":\"ET25\",\"producer\":\"Newag\",\"yearsOfProduction\":\"2018-Present\",\"weight\":120,\"length\":20.5,\"width\":3,\"maxSpeed\":120},{\"id\":\"E6ACTadb-027\",\"apiName\":\"Dragon2/E6ACTadb-027\",\"requiredDlcId\":null,\"railcarType\":\"LOCOMOTIVE\",\"typeIdentifier\":\"E6ACTadb\",\"designation\":\"ET25\",\"producer\":\"Newag\",\"yearsOfProduction\":\"2018-Present\",\"weight\":120,\"length\":20.5,\"width\":3,\"maxSpeed\":120},{\"id\":\"ET25-002\",\"apiName\":\"Dragon2/ET25-002\",\"requiredDlcId\":null,\"railcarType\":\"LOCOMOTIVE\",\"typeIdentifier\":\"E6ACTa\",\"designation\":\"ET25\",\"producer\":\"Newag\",\"yearsOfProduction\":\"2018-Present\",\"weight\":120,\"length\":20.5,\"width\":3,\"maxSpeed\":120},{\"id\":\"ED250-001\",\"apiName\":\"Pendolino/ED250-001 Variant\",\"requiredDlcId\":null,\"railcarType\":\"ELECTRIC_MULTIPLE_UNIT\",\"typeIdentifier\":\"EMU250\",\"designation\":\"ED250\",\"producer\":\"Alstom\",\"yearsOfProduction\":\"2011-2014\",\"weight\":414,\"length\":187,\"width\":3,\"maxSpeed\":250},{\"id\":\"ED250-009\",\"apiName\":\"Pendolino/ED250-009 Variant\",\"requiredDlcId\":null,\"railcarType\":\"ELECTRIC_MULTIPLE_UNIT\",\"typeIdentifier\":\"EMU250\",\"designation\":\"ED250\",\"producer\":\"Alstom\",\"yearsOfProduction\":\"2011-2014\",\"weight\":414,\"length\":187,\"width\":3,\"maxSpeed\":250},{\"id\":\"ED250-015\",\"apiName\":\"Pendolino/ED250-015 Variant\",\"requiredDlcId\":null,\"railcarType\":\"ELECTRIC_MULTIPLE_UNIT\",\"typeIdentifier\":\"EMU250\",\"designation\":\"ED250\",\"producer\":\"Alstom\",\"yearsOfProduction\":\"2011-2014\",\"weight\":414,\"length\":187,\"width\":3,\"maxSpeed\":250},{\"id\":\"ED250-018\",\"apiName\":\"Pendolino/ED250-018 Variant\",\"requiredDlcId\":null,\"railcarType\":\"ELECTRIC_MULTIPLE_UNIT\",\"typeIdentifier\":\"EMU250\",\"designation\":\"ED250\",\"producer\":\"Alstom\",\"yearsOfProduction\":\"2011-2014\",\"weight\":414,\"length\":187,\"width\":3,\"maxSpeed\":250},{\"id\":\"EN57-009\",\"apiName\":\"EN57/EN57-009\",\"requiredDlcId\":null,\"railcarType\":\"ELECTRIC_MULTIPLE_UNIT\",\"typeIdentifier\":\"5B+6B+5B\",\"designation\":\"EN57\",\"producer\":\"Pafawag Wroclaw\",\"yearsOfProduction\":\"1961-1993\",\"weight\":126.5,\"length\":64.475,\"width\":3,\"maxSpeed\":110},{\"id\":\"EN57-038\",\"apiName\":\"EN57/EN57-038\",\"requiredDlcId\":null,\"railcarType\":\"ELECTRIC_MULTIPLE_UNIT\",\"typeIdentifier\":\"5B+6B+5B\",\"designation\":\"EN57\",\"producer\":\"Pafawag Wroclaw\",\"yearsOfProduction\":\"1961-1993\",\"weight\":126.5,\"length\":64.475,\"width\":3,\"maxSpeed\":110},{\"id\":\"EN57-047\",\"apiName\":\"EN57/EN57-047\",\"requiredDlcId\":null,\"railcarType\":\"ELECTRIC_MULTIPLE_UNIT\",\"typeIdentifier\":\"5B+6B+5B\",\"designation\":\"EN57\",\"producer\":\"Pafawag Wroclaw\",\"yearsOfProduction\":\"1961-1993\",\"weight\":126.5,\"length\":64.475,\"width\":3,\"maxSpeed\":110},{\"id\":\"EN57-206\",\"apiName\":\"EN57/EN57-206\",\"requiredDlcId\":null,\"railcarType\":\"ELECTRIC_MULTIPLE_UNIT\",\"typeIdentifier\":\"5B+6B+5B\",\"designation\":\"EN57\",\"producer\":\"Pafawag Wroclaw\",\"yearsOfProduction\":\"1961-1993\",\"weight\":126.5,\"length\":64.475,\"width\":3,\"maxSpeed\":110},{\"id\":\"EN57-612\",\"apiName\":\"EN57/EN57-612\",\"requiredDlcId\":null,\"railcarType\":\"ELECTRIC_MULTIPLE_UNIT\",\"typeIdentifier\":\"5B+6B+5B\",\"designation\":\"EN57\",\"producer\":\"Pafawag Wroclaw\",\"yearsOfProduction\":\"1961-1993\",\"weight\":126.5,\"length\":64.475,\"width\":3,\"maxSpeed\":110},{\"id\":\"EN57-650\",\"apiName\":\"EN57/EN57-650\",\"requiredDlcId\":null,\"railcarType\":\"ELECTRIC_MULTIPLE_UNIT\",\"typeIdentifier\":\"5B+6B+5B\",\"designation\":\"EN57\",\"producer\":\"Pafawag Wroclaw\",\"yearsOfProduction\":\"1961-1993\",\"weight\":126.5,\"length\":64.475,\"width\":3,\"maxSpeed\":110},{\"id\":\"EN57-919\",\"apiName\":\"EN57/EN57-919\",\"requiredDlcId\":\"3583200\",\"railcarType\":\"ELECTRIC_MULTIPLE_UNIT\",\"typeIdentifier\":\"5B+6B+5B\",\"designation\":\"EN57\",\"producer\":\"Pafawag Wroclaw\",\"yearsOfProduction\":\"1961-1993\",\"weight\":126.5,\"length\":64.475,\"width\":3,\"maxSpeed\":110},{\"id\":\"EN57-1000\",\"apiName\":\"EN57/EN57-1000\",\"requiredDlcId\":null,\"railcarType\":\"ELECTRIC_MULTIPLE_UNIT\",\"typeIdentifier\":\"5B+6B+5B\",\"designation\":\"EN57\",\"producer\":\"Pafawag Wroclaw\",\"yearsOfProduction\":\"1961-1993\",\"weight\":126.5,\"length\":64.475,\"width\":3,\"maxSpeed\":110},{\"id\":\"EN57-1003\",\"apiName\":\"EN57/EN57-1003\",\"requiredDlcId\":null,\"railcarType\":\"ELECTRIC_MULTIPLE_UNIT\",\"typeIdentifier\":\"5B+6B+5B\",\"designation\":\"EN57\",\"producer\":\"Pafawag Wroclaw\",\"yearsOfProduction\":\"1961-1993\",\"weight\":126.5,\"length\":64.475,\"width\":3,\"maxSpeed\":110},{\"id\":\"EN57-1051\",\"apiName\":\"EN57/EN57-1051\",\"requiredDlcId\":null,\"railcarType\":\"ELECTRIC_MULTIPLE_UNIT\",\"typeIdentifier\":\"5B+6B+5B\",\"designation\":\"EN57\",\"producer\":\"Pafawag Wroclaw\",\"yearsOfProduction\":\"1961-1993\",\"weight\":126.5,\"length\":64.475,\"width\":3,\"maxSpeed\":110},{\"id\":\"EN57-1181\",\"apiName\":\"EN57/EN57-1181\",\"requiredDlcId\":null,\"railcarType\":\"ELECTRIC_MULTIPLE_UNIT\",\"typeIdentifier\":\"5B+6B+5B\",\"designation\":\"EN57\",\"producer\":\"Pafawag Wroclaw\",\"yearsOfProduction\":\"1961-1993\",\"weight\":126.5,\"length\":64.475,\"width\":3,\"maxSpeed\":110},{\"id\":\"EN57-1219\",\"apiName\":\"EN57/EN57-1219\",\"requiredDlcId\":null,\"railcarType\":\"ELECTRIC_MULTIPLE_UNIT\",\"typeIdentifier\":\"5B+6B+5B\",\"designation\":\"EN57\",\"producer\":\"Pafawag Wroclaw\",\"yearsOfProduction\":\"1961-1993\",\"weight\":126.5,\"length\":64.475,\"width\":3,\"maxSpeed\":110},{\"id\":\"EN57-1316\",\"apiName\":\"EN57/EN57-1316\",\"requiredDlcId\":null,\"railcarType\":\"ELECTRIC_MULTIPLE_UNIT\",\"typeIdentifier\":\"5B+6B+5B\",\"designation\":\"EN57\",\"producer\":\"Pafawag Wroclaw\",\"yearsOfProduction\":\"1961-1993\",\"weight\":126.5,\"length\":64.475,\"width\":3,\"maxSpeed\":110},{\"id\":\"EN57-1331\",\"apiName\":\"EN57/EN57-1331\",\"requiredDlcId\":null,\"railcarType\":\"ELECTRIC_MULTIPLE_UNIT\",\"typeIdentifier\":\"5B+6B+5B\",\"designation\":\"EN57\",\"producer\":\"Pafawag Wroclaw\",\"yearsOfProduction\":\"1961-1993\",\"weight\":126.5,\"length\":64.475,\"width\":3,\"maxSpeed\":110},{\"id\":\"EN57-1458\",\"apiName\":\"EN57/EN57-1458\",\"requiredDlcId\":null,\"railcarType\":\"ELECTRIC_MULTIPLE_UNIT\",\"typeIdentifier\":\"5B+6B+5B\",\"designation\":\"EN57\",\"producer\":\"Pafawag Wroclaw\",\"yearsOfProduction\":\"1961-1993\",\"weight\":126.5,\"length\":64.475,\"width\":3,\"maxSpeed\":110},{\"id\":\"EN57-1567\",\"apiName\":\"EN57/EN57-1567\",\"requiredDlcId\":null,\"railcarType\":\"ELECTRIC_MULTIPLE_UNIT\",\"typeIdentifier\":\"5B+6B+5B\",\"designation\":\"EN57\",\"producer\":\"Pafawag Wroclaw\",\"yearsOfProduction\":\"1961-1993\",\"weight\":126.5,\"length\":64.475,\"width\":3,\"maxSpeed\":110},{\"id\":\"EN57-1571\",\"apiName\":\"EN57/EN57-1571\",\"requiredDlcId\":null,\"railcarType\":\"ELECTRIC_MULTIPLE_UNIT\",\"typeIdentifier\":\"5B+6B+5B\",\"designation\":\"EN57\",\"producer\":\"Pafawag Wroclaw\",\"yearsOfProduction\":\"1961-1993\",\"weight\":126.5,\"length\":64.475,\"width\":3,\"maxSpeed\":110},{\"id\":\"EN57-1752\",\"apiName\":\"EN57/EN57-1752\",\"requiredDlcId\":null,\"railcarType\":\"ELECTRIC_MULTIPLE_UNIT\",\"typeIdentifier\":\"5B+6B+5B\",\"designation\":\"EN57\",\"producer\":\"Pafawag Wroclaw\",\"yearsOfProduction\":\"1961-1993\",\"weight\":126.5,\"length\":64.475,\"width\":3,\"maxSpeed\":110},{\"id\":\"EN57-1755\",\"apiName\":\"EN57/EN57-1755\",\"requiredDlcId\":null,\"railcarType\":\"ELECTRIC_MULTIPLE_UNIT\",\"typeIdentifier\":\"5B+6B+5B\",\"designation\":\"EN57\",\"producer\":\"Pafawag Wroclaw\",\"yearsOfProduction\":\"1961-1993\",\"weight\":126.5,\"length\":64.475,\"width\":3,\"maxSpeed\":110},{\"id\":\"EN57-1796\",\"apiName\":\"EN57/EN57-1796\",\"requiredDlcId\":null,\"railcarType\":\"ELECTRIC_MULTIPLE_UNIT\",\"typeIdentifier\":\"5B+6B+5B\",\"designation\":\"EN57\",\"producer\":\"Pafawag Wroclaw\",\"yearsOfProduction\":\"1961-1993\",\"weight\":126.5,\"length\":64.475,\"width\":3,\"maxSpeed\":110},{\"id\":\"EN57-1821\",\"apiName\":\"EN57/EN57-1821\",\"requiredDlcId\":null,\"railcarType\":\"ELECTRIC_MULTIPLE_UNIT\",\"typeIdentifier\":\"5B+6B+5B\",\"designation\":\"EN57\",\"producer\":\"Pafawag Wroclaw\",\"yearsOfProduction\":\"1961-1993\",\"weight\":126.5,\"length\":64.475,\"width\":3,\"maxSpeed\":110},{\"id\":\"EN57-614\",\"apiName\":\"EN57/EN57-614\",\"requiredDlcId\":null,\"railcarType\":\"ELECTRIC_MULTIPLE_UNIT\",\"typeIdentifier\":\"5B+6B+5B\",\"designation\":\"EN57\",\"producer\":\"Pafawag Wroclaw\",\"yearsOfProduction\":\"1961-1993\",\"weight\":126.5,\"length\":64.475,\"width\":3,\"maxSpeed\":110},{\"id\":\"EN71-002\",\"apiName\":\"EN57/EN71-002\",\"requiredDlcId\":null,\"railcarType\":\"ELECTRIC_MULTIPLE_UNIT\",\"typeIdentifier\":\"5B+6B+6B+5B\",\"designation\":\"EN71\",\"producer\":\"Pafawag Wroclaw\",\"yearsOfProduction\":\"1976\",\"weight\":182,\"length\":86.575,\"width\":3,\"maxSpeed\":110},{\"id\":\"EN71-004\",\"apiName\":\"EN57/EN71-004\",\"requiredDlcId\":null,\"railcarType\":\"ELECTRIC_MULTIPLE_UNIT\",\"typeIdentifier\":\"5B+6B+6B+5B\",\"designation\":\"EN71\",\"producer\":\"Pafawag Wroclaw\",\"yearsOfProduction\":\"1976\",\"weight\":182,\"length\":86.575,\"width\":3,\"maxSpeed\":110},{\"id\":\"EN71-005\",\"apiName\":\"EN57/EN71-005\",\"requiredDlcId\":null,\"railcarType\":\"ELECTRIC_MULTIPLE_UNIT\",\"typeIdentifier\":\"5B+6B+6B+5B\",\"designation\":\"EN71\",\"producer\":\"Pafawag Wroclaw\",\"yearsOfProduction\":\"1976\",\"weight\":182,\"length\":86.575,\"width\":3,\"maxSpeed\":110},{\"id\":\"EN71-011\",\"apiName\":\"EN57/EN71-011\",\"requiredDlcId\":null,\"railcarType\":\"ELECTRIC_MULTIPLE_UNIT\",\"typeIdentifier\":\"5B+6B+6B+5B\",\"designation\":\"EN71\",\"producer\":\"Pafawag Wroclaw\",\"yearsOfProduction\":\"1976\",\"weight\":182,\"length\":86.575,\"width\":3,\"maxSpeed\":110},{\"id\":\"EN76-006\",\"apiName\":\"Elf/EN76-006\",\"requiredDlcId\":null,\"railcarType\":\"ELECTRIC_MULTIPLE_UNIT\",\"typeIdentifier\":\"22WE\",\"designation\":\"EN76\",\"producer\":\"Pesa Bydgoszcz\",\"yearsOfProduction\":\"2011\",\"weight\":135,\"length\":74.475,\"width\":3,\"maxSpeed\":160},{\"id\":\"EN71-015\",\"apiName\":\"EN57/EN71-015\",\"requiredDlcId\":null,\"railcarType\":\"ELECTRIC_MULTIPLE_UNIT\",\"typeIdentifier\":\"5B+6B+6B+5B\",\"designation\":\"EN71\",\"producer\":\"Pafawag Wroclaw\",\"yearsOfProduction\":\"1976\",\"weight\":182,\"length\":86.575,\"width\":3,\"maxSpeed\":110},{\"id\":\"EN76-022\",\"apiName\":\"Elf/EN76-022\",\"requiredDlcId\":null,\"railcarType\":\"ELECTRIC_MULTIPLE_UNIT\",\"typeIdentifier\":\"22WEe\",\"designation\":\"EN76\",\"producer\":\"Pesa Bydgoszcz\",\"yearsOfProduction\":\"2011\",\"weight\":135,\"length\":74.475,\"width\":3,\"maxSpeed\":160},{\"id\":\"EN96-001\",\"apiName\":\"Elf/EN96-001\",\"requiredDlcId\":null,\"railcarType\":\"ELECTRIC_MULTIPLE_UNIT\",\"typeIdentifier\":\"34WE\",\"designation\":\"EN96\",\"producer\":\"Pesa Bydgoszcz\",\"yearsOfProduction\":\"2011\",\"weight\":83,\"length\":42.275,\"width\":3,\"maxSpeed\":160},{\"id\":\"EP07-135\",\"apiName\":\"4E/EP07-135\",\"requiredDlcId\":null,\"railcarType\":\"LOCOMOTIVE\",\"typeIdentifier\":\"4E\",\"designation\":\"EP07\",\"producer\":\"Pafawag Wroclaw\",\"yearsOfProduction\":\"1964-1974\",\"weight\":80,\"length\":15.9,\"width\":3,\"maxSpeed\":125},{\"id\":\"EP07-174\",\"apiName\":\"4E/EP07-174\",\"requiredDlcId\":null,\"railcarType\":\"LOCOMOTIVE\",\"typeIdentifier\":\"4E\",\"designation\":\"EP07\",\"producer\":\"Pafawag Wroclaw\",\"yearsOfProduction\":\"1964-1974\",\"weight\":80,\"length\":15.9,\"width\":3,\"maxSpeed\":125},{\"id\":\"EP08-001\",\"apiName\":\"4E/EP08-001\",\"requiredDlcId\":null,\"railcarType\":\"LOCOMOTIVE\",\"typeIdentifier\":\"102E\",\"designation\":\"EP08\",\"producer\":\"Pafawag Wroclaw\",\"yearsOfProduction\":\"1972-1976\",\"weight\":80,\"length\":15.9,\"width\":3,\"maxSpeed\":140},{\"id\":\"EP08-008\",\"apiName\":\"4E/EP08-008\",\"requiredDlcId\":null,\"railcarType\":\"LOCOMOTIVE\",\"typeIdentifier\":\"102E\",\"designation\":\"EP08\",\"producer\":\"Pafawag Wroclaw\",\"yearsOfProduction\":\"1972-1976\",\"weight\":80,\"length\":15.9,\"width\":3,\"maxSpeed\":140},{\"id\":\"EP08-013\",\"apiName\":\"4E/EP08-013\",\"requiredDlcId\":null,\"railcarType\":\"LOCOMOTIVE\",\"typeIdentifier\":\"102E\",\"designation\":\"EP08\",\"producer\":\"Pafawag Wroclaw\",\"yearsOfProduction\":\"1972-1976\",\"weight\":80,\"length\":15.9,\"width\":3,\"maxSpeed\":140},{\"id\":\"EU07-005\",\"apiName\":\"4E/EU07-005\",\"requiredDlcId\":null,\"railcarType\":\"LOCOMOTIVE\",\"typeIdentifier\":\"4E\",\"designation\":\"EU07\",\"producer\":\"Pafawag Wroclaw\",\"yearsOfProduction\":\"1964-1974\",\"weight\":80,\"length\":15.9,\"width\":3,\"maxSpeed\":125},{\"id\":\"EU07-068\",\"apiName\":\"4E/EU07-068\",\"requiredDlcId\":null,\"railcarType\":\"LOCOMOTIVE\",\"typeIdentifier\":\"4E\",\"designation\":\"EU07\",\"producer\":\"Pafawag Wroclaw\",\"yearsOfProduction\":\"1964-1974\",\"weight\":80,\"length\":15.9,\"width\":3,\"maxSpeed\":125},{\"id\":\"EU07-070\",\"apiName\":\"4E/EU07-070\",\"requiredDlcId\":null,\"railcarType\":\"LOCOMOTIVE\",\"typeIdentifier\":\"4E\",\"designation\":\"EU07\",\"producer\":\"Pafawag Wroclaw\",\"yearsOfProduction\":\"1964-1974\",\"weight\":80,\"length\":15.9,\"width\":3,\"maxSpeed\":125},{\"id\":\"EU07-085\",\"apiName\":\"4E/EU07-085\",\"requiredDlcId\":null,\"railcarType\":\"LOCOMOTIVE\",\"typeIdentifier\":\"4E\",\"designation\":\"EU07\",\"producer\":\"Pafawag Wroclaw\",\"yearsOfProduction\":\"1964-1974\",\"weight\":80,\"length\":15.9,\"width\":3,\"maxSpeed\":125},{\"id\":\"EU07-092\",\"apiName\":\"4E/EU07-092\",\"requiredDlcId\":null,\"railcarType\":\"LOCOMOTIVE\",\"typeIdentifier\":\"4E\",\"designation\":\"EU07\",\"producer\":\"Pafawag Wroclaw\",\"yearsOfProduction\":\"1964-1974\",\"weight\":80,\"length\":15.9,\"width\":3,\"maxSpeed\":125},{\"id\":\"EU07-096\",\"apiName\":\"4E/EU07-096\",\"requiredDlcId\":null,\"railcarType\":\"LOCOMOTIVE\",\"typeIdentifier\":\"4E\",\"designation\":\"EU07\",\"producer\":\"Pafawag Wroclaw\",\"yearsOfProduction\":\"1964-1974\",\"weight\":80,\"length\":15.9,\"width\":3,\"maxSpeed\":125},{\"id\":\"EU07-153\",\"apiName\":\"4E/EU07-153\",\"requiredDlcId\":null,\"railcarType\":\"LOCOMOTIVE\",\"typeIdentifier\":\"4E\",\"designation\":\"EU07\",\"producer\":\"Pafawag Wroclaw\",\"yearsOfProduction\":\"1964-1974\",\"weight\":80,\"length\":15.9,\"width\":3,\"maxSpeed\":125},{\"id\":\"EU07-193\",\"apiName\":\"4E/EU07-193\",\"requiredDlcId\":null,\"railcarType\":\"LOCOMOTIVE\",\"typeIdentifier\":\"4E\",\"designation\":\"EU07\",\"producer\":\"Pafawag Wroclaw\",\"yearsOfProduction\":\"1964-1974\",\"weight\":80,\"length\":15.9,\"width\":3,\"maxSpeed\":125},{\"id\":\"EU07-241\",\"apiName\":\"4E/EU07-241\",\"requiredDlcId\":null,\"railcarType\":\"LOCOMOTIVE\",\"typeIdentifier\":\"4E\",\"designation\":\"EU07\",\"producer\":\"Pafawag Wroclaw\",\"yearsOfProduction\":\"1964-1974\",\"weight\":80,\"length\":15.9,\"width\":3,\"maxSpeed\":125},{\"id\":\"Ty2-70\",\"apiName\":\"Ty2/Ty2-70\",\"requiredDlcId\":null,\"railcarType\":\"LOCOMOTIVE\",\"typeIdentifier\":\"Ty2\",\"designation\":\"Ty2\",\"producer\":\"Berliner Maschinenbau-Actien-Gesellschaft\",\"yearsOfProduction\":\"1942-1946\",\"weight\":98.05,\"length\":22.975,\"width\":3,\"maxSpeed\":80},{\"id\":\"Ty2-347\",\"apiName\":\"Ty2/Ty2-347\",\"requiredDlcId\":null,\"railcarType\":\"LOCOMOTIVE\",\"typeIdentifier\":\"Ty2\",\"designation\":\"Ty2\",\"producer\":\"Berliner Maschinenbau-Actien-Gesellschaft\",\"yearsOfProduction\":\"1942-1946\",\"weight\":98.05,\"length\":22.975,\"width\":3,\"maxSpeed\":80},{\"id\":\"Ty2-477\",\"apiName\":\"Ty2/Ty2-477\",\"requiredDlcId\":null,\"railcarType\":\"LOCOMOTIVE\",\"typeIdentifier\":\"Ty2\",\"designation\":\"Ty2\",\"producer\":\"Oberschlesische Lokomotivwerke AG Krenau\",\"yearsOfProduction\":\"1942-1946\",\"weight\":98.05,\"length\":22.975,\"width\":3,\"maxSpeed\":80},{\"id\":\"Ty2-540\",\"apiName\":\"Ty2/Ty2-540\",\"requiredDlcId\":null,\"railcarType\":\"LOCOMOTIVE\",\"typeIdentifier\":\"Ty2\",\"designation\":\"Ty2\",\"producer\":\"Schichau-Werke\",\"yearsOfProduction\":\"1942-1946\",\"weight\":98.05,\"length\":22.975,\"width\":3,\"maxSpeed\":80},{\"id\":\"ET22-1163\",\"apiName\":\"201E/ET22-1163\",\"requiredDlcId\":\"2868050\",\"railcarType\":\"LOCOMOTIVE\",\"typeIdentifier\":\"201E\",\"designation\":\"ET22\",\"producer\":\"Pafawag Wroclaw\",\"yearsOfProduction\":\"1969-1989\",\"weight\":120,\"length\":19.35,\"width\":3,\"maxSpeed\":125},{\"id\":\"ET22-243\",\"apiName\":\"201E/ET22-243\",\"requiredDlcId\":\"2868050\",\"railcarType\":\"LOCOMOTIVE\",\"typeIdentifier\":\"201E\",\"designation\":\"ET22\",\"producer\":\"Pafawag Wroclaw\",\"yearsOfProduction\":\"1969-1989\",\"weight\":120,\"length\":19.35,\"width\":3,\"maxSpeed\":125},{\"id\":\"ET22-256\",\"apiName\":\"201E/ET22-256\",\"requiredDlcId\":\"2868050\",\"railcarType\":\"LOCOMOTIVE\",\"typeIdentifier\":\"201E\",\"designation\":\"ET22\",\"producer\":\"Pafawag Wroclaw\",\"yearsOfProduction\":\"1969-1989\",\"weight\":120,\"length\":19.35,\"width\":3,\"maxSpeed\":125},{\"id\":\"ET22-644\",\"apiName\":\"201E/ET22-644\",\"requiredDlcId\":\"2868050\",\"railcarType\":\"LOCOMOTIVE\",\"typeIdentifier\":\"201E\",\"designation\":\"ET22\",\"producer\":\"Pafawag Wroclaw\",\"yearsOfProduction\":\"1969-1989\",\"weight\":120,\"length\":19.35,\"width\":3,\"maxSpeed\":125},{\"id\":\"ET22-836\",\"apiName\":\"201E/ET22-836\",\"requiredDlcId\":\"2868050\",\"railcarType\":\"LOCOMOTIVE\",\"typeIdentifier\":\"201E\",\"designation\":\"ET22\",\"producer\":\"Pafawag Wroclaw\",\"yearsOfProduction\":\"1969-1989\",\"weight\":120,\"length\":19.35,\"width\":3,\"maxSpeed\":125},{\"id\":\"ET22-911\",\"apiName\":\"201E/ET22-911\",\"requiredDlcId\":\"2868050\",\"railcarType\":\"LOCOMOTIVE\",\"typeIdentifier\":\"201E\",\"designation\":\"ET22\",\"producer\":\"Pafawag Wroclaw\",\"yearsOfProduction\":\"1969-1989\",\"weight\":120,\"length\":19.35,\"width\":3,\"maxSpeed\":125},{\"id\":\"a9emnouz-61511970214-5\",\"apiName\":\"Z2/a9emnouz_61511970214-5\",\"requiredDlcId\":null,\"railcarType\":\"WAGON\",\"typeIdentifier\":\"B91\",\"designation\":\"A9mnouz\",\"producer\":\"VEB Waggonbau Bautzen\",\"yearsOfProduction\":\"1991\",\"weight\":44,\"length\":26.4,\"width\":3,\"maxSpeed\":160},{\"id\":\"a9mnouz-61511970234-3\",\"apiName\":\"Z2/a9mnouz_61511970234-3\",\"requiredDlcId\":null,\"railcarType\":\"WAGON\",\"typeIdentifier\":\"B91\",\"designation\":\"A9mnouz\",\"producer\":\"VEB Waggonbau Bautzen\",\"yearsOfProduction\":\"1991\",\"weight\":44,\"length\":26.4,\"width\":3,\"maxSpeed\":160},{\"id\":\"112A-50-51-19-08-136-0\",\"apiName\":\"11xa/112A_50 51 19-08 136-0 Variant\",\"requiredDlcId\":null,\"railcarType\":\"WAGON\",\"typeIdentifier\":\"112Ag\",\"designation\":\"A9ou\",\"producer\":\"HCP\",\"yearsOfProduction\":\"1978-1984\",\"weight\":40,\"length\":24.5,\"width\":3,\"maxSpeed\":120},{\"id\":\"112A-51-51-19-70-003-4\",\"apiName\":\"11xa/112A_51 51 19-70 003-4 Variant\",\"requiredDlcId\":null,\"railcarType\":\"WAGON\",\"typeIdentifier\":\"112Ag\",\"designation\":\"A9ou\",\"producer\":\"HCP\",\"yearsOfProduction\":\"1978-1984\",\"weight\":40,\"length\":24.5,\"width\":3,\"maxSpeed\":160},{\"id\":\"112A-50-51-19-00-189-7\",\"apiName\":\"11xa/112A_50 51 19-00 189-7 Variant\",\"requiredDlcId\":null,\"railcarType\":\"WAGON\",\"typeIdentifier\":\"112Ag\",\"designation\":\"Adnu\",\"producer\":\"HCP\",\"yearsOfProduction\":\"1978-1984\",\"weight\":40,\"length\":24.5,\"width\":3,\"maxSpeed\":120},{\"id\":\"112A-50-51-19-08-095-8\",\"apiName\":\"11xa/112A_50 51 19-08 095-8 Variant\",\"requiredDlcId\":null,\"railcarType\":\"WAGON\",\"typeIdentifier\":\"112Am\",\"designation\":\"Adnu\",\"producer\":\"HCP\",\"yearsOfProduction\":\"1986-1987\",\"weight\":40,\"length\":24.5,\"width\":3,\"maxSpeed\":160},{\"id\":\"b10bmnouz-61512071105-1\",\"apiName\":\"Z2/b10bmnouz_61512071105_1\",\"requiredDlcId\":null,\"railcarType\":\"WAGON\",\"typeIdentifier\":\"156A\",\"designation\":\"B10bmnouz\",\"producer\":\"FPS Poznan\",\"yearsOfProduction\":\"2014\",\"weight\":46,\"length\":26.4,\"width\":3,\"maxSpeed\":160},{\"id\":\"111A-50-51-20-08-607-7\",\"apiName\":\"11xa/111A_50 51 20-08 607-7 Variant\",\"requiredDlcId\":null,\"railcarType\":\"WAGON\",\"typeIdentifier\":\"111Aw\",\"designation\":\"B10nou\",\"producer\":\"HCP\",\"yearsOfProduction\":\"1986-1988\",\"weight\":40,\"length\":24.5,\"width\":3,\"maxSpeed\":120},{\"id\":\"111A-51-51-20-71-102-0\",\"apiName\":\"11xa/111A_51 51 20-71 102-0 Variant\",\"requiredDlcId\":null,\"railcarType\":\"WAGON\",\"typeIdentifier\":\"111Au\",\"designation\":\"B10nouz\",\"producer\":\"HCP\",\"yearsOfProduction\":\"1984-1986\",\"weight\":40,\"length\":24.5,\"width\":3,\"maxSpeed\":160},{\"id\":\"111A-50-51-20-00-608-3\",\"apiName\":\"11xa/111A_50 51 20-00 608-3 Variant\",\"requiredDlcId\":null,\"railcarType\":\"WAGON\",\"typeIdentifier\":\"111Ah\",\"designation\":\"B10ou\",\"producer\":\"Pafawag Wroclaw\",\"yearsOfProduction\":\"1979-1986\",\"weight\":40,\"length\":24.5,\"width\":3,\"maxSpeed\":120},{\"id\":\"111A-51-51-20-70-829-9\",\"apiName\":\"11xa/111A_51 51 20-70 829-9 Variant\",\"requiredDlcId\":null,\"railcarType\":\"WAGON\",\"typeIdentifier\":\"111Ah\",\"designation\":\"B10ou\",\"producer\":\"Pafawag Wroclaw\",\"yearsOfProduction\":\"1979-1986\",\"weight\":40,\"length\":24.5,\"width\":3,\"maxSpeed\":160},{\"id\":\"b11mnouz-61512170064-0\",\"apiName\":\"Z2/b11mnouz_61512170064-0\",\"requiredDlcId\":null,\"railcarType\":\"WAGON\",\"typeIdentifier\":\"G90\",\"designation\":\"B11bmnouz\",\"producer\":\"EB Waggonbau Görlitz\",\"yearsOfProduction\":\"1990\",\"weight\":47,\"length\":26.4,\"width\":3,\"maxSpeed\":160},{\"id\":\"b11mnouz-61512170098-8\",\"apiName\":\"Z2/b11mnouz_61512170098-8\",\"requiredDlcId\":null,\"railcarType\":\"WAGON\",\"typeIdentifier\":\"G90\",\"designation\":\"B11bmnouz\",\"producer\":\"EB Waggonbau Görlitz\",\"yearsOfProduction\":\"1990\",\"weight\":46,\"length\":26.4,\"width\":3,\"maxSpeed\":160},{\"id\":\"b11gmnouz-61512170107-7\",\"apiName\":\"Z2/b11gmnouz_61512170107-7\",\"requiredDlcId\":null,\"railcarType\":\"WAGON\",\"typeIdentifier\":\"B91\",\"designation\":\"B11gmnouz\",\"producer\":\"VEB Waggonbau Bautzen\",\"yearsOfProduction\":\"1991\",\"weight\":46,\"length\":26.4,\"width\":3,\"maxSpeed\":160},{\"id\":\"wrmnouz-61518870191-1\",\"apiName\":\"Z2/wrmnouz_61518870191_1\",\"requiredDlcId\":null,\"railcarType\":\"WAGON\",\"typeIdentifier\":\"406A\",\"designation\":\"WRmnouz\",\"producer\":\"ABB Henschel\",\"yearsOfProduction\":\"1996\",\"weight\":46,\"length\":26.4,\"width\":3,\"maxSpeed\":160},{\"id\":\"110Ac_50 51 59-78 003-8\",\"apiName\":\"11xa/80s/110Ac_50 51 59-78 003-8 Variant\",\"requiredDlcId\":null,\"railcarType\":\"WAGON\",\"typeIdentifier\":\"110Ac\",\"designation\":\"Bc9ou\",\"producer\":\"\",\"yearsOfProduction\":\"\",\"weight\":40,\"length\":24.4875,\"width\":3,\"maxSpeed\":160},{\"id\":\"80s/110Ac_50 51 59-78 003-8\",\"apiName\":\"11xa/80s/110Ac_50 51 59-78 003-8 Variant 80s\",\"requiredDlcId\":null,\"railcarType\":\"WAGON\",\"typeIdentifier\":\"110Ac\",\"designation\":\"Bcdu\",\"producer\":\"\",\"yearsOfProduction\":\"\",\"weight\":40,\"length\":24.4875,\"width\":3,\"maxSpeed\":160},{\"id\":\"80s/110Ac_51 51 59-70 048-0\",\"apiName\":\"11xa/80s/110Ac_51 51 59-70 048-0 Variant 80s\",\"requiredDlcId\":null,\"railcarType\":\"WAGON\",\"typeIdentifier\":\"110Ac\",\"designation\":\"Bcdu\",\"producer\":\"\",\"yearsOfProduction\":\"\",\"weight\":40,\"length\":24.4875,\"width\":3,\"maxSpeed\":160},{\"id\":\"80s/110Ac_51 51 59-80 271-6\",\"apiName\":\"11xa/80s/110Ac_51 51 59-80 271-6 Variant 80s\",\"requiredDlcId\":null,\"railcarType\":\"WAGON\",\"typeIdentifier\":\"110Ac\",\"designation\":\"Bcwxz\",\"producer\":\"\",\"yearsOfProduction\":\"\",\"weight\":40,\"length\":24.4875,\"width\":3,\"maxSpeed\":160},{\"id\":\"80s/111A_50 51 20-00 608-3\",\"apiName\":\"11xa/80s/111A_50 51 20-00 608-3 Variant 80s\",\"requiredDlcId\":null,\"railcarType\":\"WAGON\",\"typeIdentifier\":\"111A\",\"designation\":\"Bdnu\",\"producer\":\"Pafawag Wroclaw\",\"yearsOfProduction\":\"1979-1986\",\"weight\":40,\"length\":24.4875,\"width\":3,\"maxSpeed\":120},{\"id\":\"80s/111A_50 51 20-08 607-7\",\"apiName\":\"11xa/80s/111A_50 51 20-08 607-7 Variant 80s\",\"requiredDlcId\":null,\"railcarType\":\"WAGON\",\"typeIdentifier\":\"111A\",\"designation\":\"Bdnu\",\"producer\":\"HCP\",\"yearsOfProduction\":\"1986-1988\",\"weight\":40,\"length\":24.4875,\"width\":3,\"maxSpeed\":120},{\"id\":\"80s/112A_50 51 19-00 189-7\",\"apiName\":\"11xa/80s/112A_50 51 19-00 189-7 Variant 80s\",\"requiredDlcId\":null,\"railcarType\":\"WAGON\",\"typeIdentifier\":\"112Ag\",\"designation\":\"Adnu\",\"producer\":\"HCP\",\"yearsOfProduction\":\"1978-1984\",\"weight\":40,\"length\":24.4875,\"width\":3,\"maxSpeed\":120},{\"id\":\"80s/112A_50 51 19-08 095-8\",\"apiName\":\"11xa/80s/112A_50 51 19-08 095-8 Variant 80s\",\"requiredDlcId\":null,\"railcarType\":\"WAGON\",\"typeIdentifier\":\"112Am\",\"designation\":\"Adnu\",\"producer\":\"HCP\",\"yearsOfProduction\":\"1986-1987\",\"weight\":40,\"length\":24.4875,\"width\":3,\"maxSpeed\":160},{\"id\":\"230-01-31514508558-7\",\"apiName\":\"629Z/230-01_31514508558-7\",\"requiredDlcId\":null,\"railcarType\":\"WAGON\",\"typeIdentifier\":\"230-01\",\"designation\":\"Sgmmns-x\",\"producer\":\"Tatravagónka Poprad\",\"yearsOfProduction\":\"2022\",\"weight\":16.5,\"length\":13.4875,\"width\":3,\"maxSpeed\":120},{\"id\":\"434Z-31514553133-5\",\"apiName\":\"629Z/434Z_31514553133-5\",\"requiredDlcId\":\"2868050\",\"railcarType\":\"WAGON\",\"typeIdentifier\":\"434Z\",\"designation\":\"Sgns\",\"producer\":\"EKK Wagon\",\"yearsOfProduction\":\"2013\",\"weight\":18.875,\"length\":19.7375,\"width\":3,\"maxSpeed\":120},{\"id\":\"441V-31516635283-3\",\"apiName\":\"441V/441V_31516635283-3\",\"requiredDlcId\":\"2868050\",\"railcarType\":\"WAGON\",\"typeIdentifier\":\"441V\",\"designation\":\"Falns\",\"producer\":\"Zastal\",\"yearsOfProduction\":\"2005-2007\",\"weight\":24,\"length\":13.5,\"width\":3,\"maxSpeed\":120},{\"id\":\"441V-31516635512-5\",\"apiName\":\"441V/441V_31516635512-5\",\"requiredDlcId\":\"2868050\",\"railcarType\":\"WAGON\",\"typeIdentifier\":\"441V\",\"designation\":\"Falns\",\"producer\":\"Zastal\",\"yearsOfProduction\":\"2005-2007\",\"weight\":24,\"length\":13.5,\"width\":3,\"maxSpeed\":120},{\"id\":\"629Z-31514960133-0\",\"apiName\":\"629Z/629Z_31514960133-0\",\"requiredDlcId\":\"2868050\",\"railcarType\":\"WAGON\",\"typeIdentifier\":\"629Z\",\"designation\":\"Sggrss\",\"producer\":\"EKK Wagon\",\"yearsOfProduction\":\"2013\",\"weight\":28.5,\"length\":26.6375,\"width\":3,\"maxSpeed\":120},{\"id\":\"412W-v4-364-9\",\"apiName\":\"412W/412W_v4_364-9 Variant\",\"requiredDlcId\":null,\"railcarType\":\"WAGON\",\"typeIdentifier\":\"412W\",\"designation\":\"EAOS\",\"producer\":\"Zastal\",\"yearsOfProduction\":\"1983-1986\",\"weight\":20,\"length\":14.025,\"width\":3,\"maxSpeed\":100},{\"id\":\"412W-v4-364-9-b\",\"apiName\":\"412W/412W_v4_364-9_b Variant\",\"requiredDlcId\":null,\"railcarType\":\"WAGON\",\"typeIdentifier\":\"412W\",\"designation\":\"EAOS\",\"producer\":\"Zastal\",\"yearsOfProduction\":\"1983-1986\",\"weight\":20,\"length\":14.025,\"width\":3,\"maxSpeed\":100},{\"id\":\"412W-33515356394-5\",\"apiName\":\"412W/412W_33515356394-5\",\"requiredDlcId\":null,\"railcarType\":\"WAGON\",\"typeIdentifier\":\"412W\",\"designation\":\"EAOS\",\"producer\":\"Zastal\",\"yearsOfProduction\":\"1983-1986\",\"weight\":20,\"length\":14.025,\"width\":3,\"maxSpeed\":100},{\"id\":\"412W-33565300118-0\",\"apiName\":\"412W/412W_33565300118-0\",\"requiredDlcId\":null,\"railcarType\":\"WAGON\",\"typeIdentifier\":\"412W\",\"designation\":\"EAOS\",\"producer\":\"Zastal\",\"yearsOfProduction\":\"1983-1986\",\"weight\":20,\"length\":14.025,\"width\":3,\"maxSpeed\":100},{\"id\":\"412W-33565300177-6\",\"apiName\":\"412W/412W_33565300177-6\",\"requiredDlcId\":null,\"railcarType\":\"WAGON\",\"typeIdentifier\":\"412W\",\"designation\":\"EAOS\",\"producer\":\"Zastal\",\"yearsOfProduction\":\"1983-1986\",\"weight\":20,\"length\":14.025,\"width\":3,\"maxSpeed\":100},{\"id\":\"424Z\",\"apiName\":\"424Z/424Z\",\"requiredDlcId\":null,\"railcarType\":\"WAGON\",\"typeIdentifier\":\"424Z\",\"designation\":\"SGS\",\"producer\":\"Fabryka Wagonow Swidnica\",\"yearsOfProduction\":\"1971-1976\",\"weight\":23.5,\"length\":19.9,\"width\":3,\"maxSpeed\":120},{\"id\":\"424Z-b\",\"apiName\":\"424Z/424Z_brazowy\",\"requiredDlcId\":null,\"railcarType\":\"WAGON\",\"typeIdentifier\":\"424Z\",\"designation\":\"SGS\",\"producer\":\"Fabryka Wagonow Swidnica\",\"yearsOfProduction\":\"1971-1976\",\"weight\":23.5,\"length\":19.9,\"width\":3,\"maxSpeed\":120},{\"id\":\"408S\",\"apiName\":\"408S/408S\",\"requiredDlcId\":null,\"railcarType\":\"WAGON\",\"typeIdentifier\":\"408S\",\"designation\":\"UACS\",\"producer\":\"Fabryka Wagonow Swidnica\",\"yearsOfProduction\":\"1968-1981\",\"weight\":24,\"length\":14.075,\"width\":3,\"maxSpeed\":120},{\"id\":\"406Ra-33510079375-1\",\"apiName\":\"406Ra/406Ra_33510079375-1\",\"requiredDlcId\":\"2868050\",\"railcarType\":\"WAGON\",\"typeIdentifier\":\"406Ra\",\"designation\":\"Zaes\",\"producer\":\"Fabryka Wagonow Swidnica\",\"yearsOfProduction\":\"1964-1981\",\"weight\":23,\"length\":12.325,\"width\":3,\"maxSpeed\":100},{\"id\":\"406Ra-33517881520-5\",\"apiName\":\"406Ra/406Ra_33517881520-5\",\"requiredDlcId\":\"2868050\",\"railcarType\":\"WAGON\",\"typeIdentifier\":\"406Ra\",\"designation\":\"Zaes\",\"producer\":\"Fabryka Wagonow Swidnica\",\"yearsOfProduction\":\"1964-1981\",\"weight\":23,\"length\":12.325,\"width\":3,\"maxSpeed\":100},{\"id\":\"406Ra-33517980031-3\",\"apiName\":\"406Ra/406Ra_33517980031-3\",\"requiredDlcId\":\"2868050\",\"railcarType\":\"WAGON\",\"typeIdentifier\":\"406Ra\",\"designation\":\"Zaes\",\"producer\":\"Fabryka Wagonow Swidnica\",\"yearsOfProduction\":\"1964-1981\",\"weight\":23,\"length\":12.325,\"width\":3,\"maxSpeed\":100},{\"id\":\"406Ra-33517982861-1\",\"apiName\":\"406Ra/406Ra_33517982861-1\",\"requiredDlcId\":\"2868050\",\"railcarType\":\"WAGON\",\"typeIdentifier\":\"406Ra\",\"designation\":\"Zaes\",\"producer\":\"Fabryka Wagonow Swidnica\",\"yearsOfProduction\":\"1964-1981\",\"weight\":23,\"length\":12.325,\"width\":3,\"maxSpeed\":100},{\"id\":\"406Ra-34517981215-0\",\"apiName\":\"406Ra/406Ra_34517981215-0\",\"requiredDlcId\":\"2868050\",\"railcarType\":\"WAGON\",\"typeIdentifier\":\"406Ra\",\"designation\":\"Zaes\",\"producer\":\"Fabryka Wagonow Swidnica\",\"yearsOfProduction\":\"1964-1981\",\"weight\":23,\"length\":12.325,\"width\":3,\"maxSpeed\":100},{\"id\":\"406Rb-84517862699-8\",\"apiName\":\"406Ra/406Rb_84517862699-8\",\"requiredDlcId\":\"2868050\",\"railcarType\":\"WAGON\",\"typeIdentifier\":\"406Rb\",\"designation\":\"Zas\",\"producer\":\"Fabryka Wagonow Swidnica\",\"yearsOfProduction\":\"1964-1981\",\"weight\":23,\"length\":12.325,\"width\":3,\"maxSpeed\":100},{\"id\":\"163_021-9\",\"apiName\":\"CD163/163_021-9\",\"requiredDlcId\":\"4009020\",\"railcarType\":\"LOCOMOTIVE\",\"typeIdentifier\":\"71E\",\"designation\":\"163\",\"producer\":\"Škoda Plzeň\",\"yearsOfProduction\":\"1984-1986\",\"weight\":84.5,\"length\":16.8,\"width\":3,\"maxSpeed\":120},{\"id\":\"163_029-2\",\"apiName\":\"CD163/163_029-2\",\"requiredDlcId\":\"4009020\",\"railcarType\":\"LOCOMOTIVE\",\"typeIdentifier\":\"71E\",\"designation\":\"163\",\"producer\":\"Škoda Plzeň\",\"yearsOfProduction\":\"1984-1986\",\"weight\":84.5,\"length\":16.8,\"width\":3,\"maxSpeed\":120},{\"id\":\"163_030-0\",\"apiName\":\"CD163/163_030-0\",\"requiredDlcId\":\"4009020\",\"railcarType\":\"LOCOMOTIVE\",\"typeIdentifier\":\"71E\",\"designation\":\"163\",\"producer\":\"Škoda Plzeň\",\"yearsOfProduction\":\"1984-1986\",\"weight\":84.5,\"length\":16.8,\"width\":3,\"maxSpeed\":120},{\"id\":\"163_034-2\",\"apiName\":\"CD163/163_034-2\",\"requiredDlcId\":\"4009020\",\"railcarType\":\"LOCOMOTIVE\",\"typeIdentifier\":\"71E\",\"designation\":\"163\",\"producer\":\"Škoda Plzeň\",\"yearsOfProduction\":\"1984-1986\",\"weight\":84.5,\"length\":16.8,\"width\":3,\"maxSpeed\":120},{\"id\":\"163_035-9\",\"apiName\":\"CD163/163_035-9\",\"requiredDlcId\":\"4009020\",\"railcarType\":\"LOCOMOTIVE\",\"typeIdentifier\":\"71E\",\"designation\":\"163\",\"producer\":\"Škoda Plzeň\",\"yearsOfProduction\":\"1984-1986\",\"weight\":84.5,\"length\":16.8,\"width\":3,\"maxSpeed\":120},{\"id\":\"163_040-9\",\"apiName\":\"CD163/163_040-9\",\"requiredDlcId\":\"4009020\",\"railcarType\":\"LOCOMOTIVE\",\"typeIdentifier\":\"71E\",\"designation\":\"163\",\"producer\":\"Škoda Plzeň\",\"yearsOfProduction\":\"1984-1986\",\"weight\":84.5,\"length\":16.8,\"width\":3,\"maxSpeed\":120},{\"id\":\"163_041-7\",\"apiName\":\"CD163/163_041-7\",\"requiredDlcId\":\"4009020\",\"railcarType\":\"LOCOMOTIVE\",\"typeIdentifier\":\"71E\",\"designation\":\"163\",\"producer\":\"Škoda Plzeň\",\"yearsOfProduction\":\"1984-1986\",\"weight\":84.5,\"length\":16.8,\"width\":3,\"maxSpeed\":120},{\"id\":\"163_042-5\",\"apiName\":\"CD163/163_042-5\",\"requiredDlcId\":\"4009020\",\"railcarType\":\"LOCOMOTIVE\",\"typeIdentifier\":\"71E\",\"designation\":\"163\",\"producer\":\"Škoda Plzeň\",\"yearsOfProduction\":\"1984-1986\",\"weight\":84.5,\"length\":16.8,\"width\":3,\"maxSpeed\":120},{\"id\":\"163_043-3\",\"apiName\":\"CD163/163_043-3\",\"requiredDlcId\":\"4009020\",\"railcarType\":\"LOCOMOTIVE\",\"typeIdentifier\":\"71E\",\"designation\":\"163\",\"producer\":\"Škoda Plzeň\",\"yearsOfProduction\":\"1984-1986\",\"weight\":84.5,\"length\":16.8,\"width\":3,\"maxSpeed\":120},{\"id\":\"163_045-8\",\"apiName\":\"CD163/163_045-8\",\"requiredDlcId\":\"4009020\",\"railcarType\":\"LOCOMOTIVE\",\"typeIdentifier\":\"71E\",\"designation\":\"163\",\"producer\":\"Škoda Plzeň\",\"yearsOfProduction\":\"1984-1986\",\"weight\":84.5,\"length\":16.8,\"width\":3,\"maxSpeed\":120},{\"id\":\"163_046-6\",\"apiName\":\"CD163/163_046-6\",\"requiredDlcId\":\"4009020\",\"railcarType\":\"LOCOMOTIVE\",\"typeIdentifier\":\"71E\",\"designation\":\"163\",\"producer\":\"Škoda Plzeň\",\"yearsOfProduction\":\"1984-1986\",\"weight\":84.5,\"length\":16.8,\"width\":3,\"maxSpeed\":120},{\"id\":\"36wed-001\",\"apiName\":\"Impuls/36wed-001\",\"requiredDlcId\":\"4380650\",\"railcarType\":\"ELECTRIC_MULTIPLE_UNIT\",\"typeIdentifier\":\"36WEd\",\"designation\":\"36WEd\",\"producer\":\"Newag\",\"yearsOfProduction\":\"2018-2019\",\"weight\":111,\"length\":59.3,\"width\":3,\"maxSpeed\":160},{\"id\":\"36wed-002\",\"apiName\":\"Impuls/36wed-002\",\"requiredDlcId\":\"4380650\",\"railcarType\":\"ELECTRIC_MULTIPLE_UNIT\",\"typeIdentifier\":\"36WEd\",\"designation\":\"36WEd\",\"producer\":\"Newag\",\"yearsOfProduction\":\"2018-2019\",\"weight\":111,\"length\":59.3,\"width\":3,\"maxSpeed\":160},{\"id\":\"36wed-003\",\"apiName\":\"Impuls/36wed-003\",\"requiredDlcId\":\"4380650\",\"railcarType\":\"ELECTRIC_MULTIPLE_UNIT\",\"typeIdentifier\":\"36WEd\",\"designation\":\"36WEd\",\"producer\":\"Newag\",\"yearsOfProduction\":\"2018-2019\",\"weight\":111,\"length\":59.3,\"width\":3,\"maxSpeed\":160},{\"id\":\"36wed-004\",\"apiName\":\"Impuls/36wed-004\",\"requiredDlcId\":\"4380650\",\"railcarType\":\"ELECTRIC_MULTIPLE_UNIT\",\"typeIdentifier\":\"36WEd\",\"designation\":\"36WEd\",\"producer\":\"Newag\",\"yearsOfProduction\":\"2018-2019\",\"weight\":111,\"length\":59.3,\"width\":3,\"maxSpeed\":160},{\"id\":\"36wed-005\",\"apiName\":\"Impuls/36wed-005\",\"requiredDlcId\":\"4380650\",\"railcarType\":\"ELECTRIC_MULTIPLE_UNIT\",\"typeIdentifier\":\"36WEd\",\"designation\":\"36WEd\",\"producer\":\"Newag\",\"yearsOfProduction\":\"2018-2019\",\"weight\":111,\"length\":59.3,\"width\":3,\"maxSpeed\":160},{\"id\":\"36wed-006\",\"apiName\":\"Impuls/36wed-006\",\"requiredDlcId\":\"4380650\",\"railcarType\":\"ELECTRIC_MULTIPLE_UNIT\",\"typeIdentifier\":\"36WEd\",\"designation\":\"36WEd\",\"producer\":\"Newag\",\"yearsOfProduction\":\"2018-2019\",\"weight\":111,\"length\":59.3,\"width\":3,\"maxSpeed\":160},{\"id\":\"36wed-007\",\"apiName\":\"Impuls/36wed-007\",\"requiredDlcId\":\"4380650\",\"railcarType\":\"ELECTRIC_MULTIPLE_UNIT\",\"typeIdentifier\":\"36WEd\",\"designation\":\"36WEd\",\"producer\":\"Newag\",\"yearsOfProduction\":\"2018-2019\",\"weight\":111,\"length\":59.3,\"width\":3,\"maxSpeed\":160},{\"id\":\"36wed-008\",\"apiName\":\"Impuls/36wed-008\",\"requiredDlcId\":\"4380650\",\"railcarType\":\"ELECTRIC_MULTIPLE_UNIT\",\"typeIdentifier\":\"36WEd\",\"designation\":\"36WEd\",\"producer\":\"Newag\",\"yearsOfProduction\":\"2018-2019\",\"weight\":111,\"length\":59.3,\"width\":3,\"maxSpeed\":160},{\"id\":\"36wed-009\",\"apiName\":\"Impuls/36wed-009\",\"requiredDlcId\":\"4380650\",\"railcarType\":\"ELECTRIC_MULTIPLE_UNIT\",\"typeIdentifier\":\"36WEd\",\"designation\":\"36WEd\",\"producer\":\"Newag\",\"yearsOfProduction\":\"2018-2019\",\"weight\":111,\"length\":59.3,\"width\":3,\"maxSpeed\":160},{\"id\":\"36wed-010\",\"apiName\":\"Impuls/36wed-010\",\"requiredDlcId\":\"4380650\",\"railcarType\":\"ELECTRIC_MULTIPLE_UNIT\",\"typeIdentifier\":\"36WEd\",\"designation\":\"36WEd\",\"producer\":\"Newag\",\"yearsOfProduction\":\"2018-2019\",\"weight\":111,\"length\":59.3,\"width\":3,\"maxSpeed\":160},{\"id\":\"36wed-011\",\"apiName\":\"Impuls/36wed-011\",\"requiredDlcId\":\"4380650\",\"railcarType\":\"ELECTRIC_MULTIPLE_UNIT\",\"typeIdentifier\":\"36WEd\",\"designation\":\"36WEd\",\"producer\":\"Newag\",\"yearsOfProduction\":\"2018-2019\",\"weight\":111,\"length\":59.3,\"width\":3,\"maxSpeed\":160},{\"id\":\"36wed-012\",\"apiName\":\"Impuls/36wed-012\",\"requiredDlcId\":\"4380650\",\"railcarType\":\"ELECTRIC_MULTIPLE_UNIT\",\"typeIdentifier\":\"36WEd\",\"designation\":\"36WEd\",\"producer\":\"Newag\",\"yearsOfProduction\":\"2018-2019\",\"weight\":111,\"length\":59.3,\"width\":3,\"maxSpeed\":160},{\"id\":\"36wed-013\",\"apiName\":\"Impuls/36wed-013\",\"requiredDlcId\":\"4380650\",\"railcarType\":\"ELECTRIC_MULTIPLE_UNIT\",\"typeIdentifier\":\"36WEd\",\"designation\":\"36WEd\",\"producer\":\"Newag\",\"yearsOfProduction\":\"2018-2019\",\"weight\":111,\"length\":59.3,\"width\":3,\"maxSpeed\":160},{\"id\":\"36wed-014\",\"apiName\":\"Impuls/36wed-014\",\"requiredDlcId\":\"4380650\",\"railcarType\":\"ELECTRIC_MULTIPLE_UNIT\",\"typeIdentifier\":\"36WEd\",\"designation\":\"36WEd\",\"producer\":\"Newag\",\"yearsOfProduction\":\"2018-2019\",\"weight\":111,\"length\":59.3,\"width\":3,\"maxSpeed\":160}]");
}),
"[project]/src/lib/simrail/railcarSpecs.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "lookupRailcarSpec",
    ()=>lookupRailcarSpec,
    "railcarImageUrl",
    ()=>railcarImageUrl,
    "steamDlcUrl",
    ()=>steamDlcUrl
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$data$2f$railcars$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/simrail/data/railcars.json.[json].cjs [app-ssr] (ecmascript)");
;
const RAILCARS = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$data$2f$railcars$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"];
const BY_API_NAME = new Map(RAILCARS.map((r)=>[
        r.apiName,
        r
    ]));
/**
 * Only locomotives and EMUs were photographed — none of the 42 wagon entries
 * have an image, so wagons always fall back to the generated silhouette.
 * `E6ACTa-005` has a photo but, as of this vendoring, no matching spec entry.
 */ const IDS_WITH_IMAGE = new Set([
    'E6ACTa-005',
    ...RAILCARS.filter((r)=>r.railcarType !== 'WAGON').map((r)=>r.id)
]);
function lookupRailcarSpec(apiName) {
    return BY_API_NAME.get(apiName) ?? null;
}
function railcarImageUrl(spec) {
    return IDS_WITH_IMAGE.has(spec.id) ? `/trains/${spec.id}.webp` : null;
}
function steamDlcUrl(dlcId) {
    return `https://store.steampowered.com/app/${dlcId}`;
}
}),
"[project]/src/lib/simrail/vehicles.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CATEGORY_COLORS",
    ()=>CATEGORY_COLORS,
    "leadVehicle",
    ()=>leadVehicle,
    "parseConsist",
    ()=>parseConsist,
    "parseVehicle",
    ()=>parseVehicle
]);
/**
 * Vehicle identification.
 *
 * The `Vehicles` array arrives as opaque asset paths. The wiki only ever shows
 * the simple EMU form, but live servers use a much richer grammar — this parser
 * is written against 1138 distinct strings sampled from de1/en1/pl1/cz1:
 *
 *   family / type [_ uicNumber] [: brakeRegime [: loadWeight]] [@ Cargo]
 *
 *   EN57/EN57-1316                                    passenger EMU
 *   EN57/EN71-002                                     family ≠ type, so read the type
 *   412W/412W_33565300177-6:P:48@Coal                 open wagon, 48 t of coal
 *   629Z/629Z_31514960133-0:P:0                       same wagon type, empty (0 t)
 *   441V/441V_31516635283-3:P:52@Coal                 self-discharging hopper
 *   629Z/629Z_31514960133-0:P:76@RandomContainer2x40  container flat
 *   406Ra/406Ra_34517981215-0:P:42@Ethanol            tank wagon
 *   412W/412W_v4_364-9 Variant:P:41@Ballast           skin variant
 *   163_035-9:P                                       loco, no family segment
 *
 * The segment after the colon is the wagon's brake regime — `G`/`P`/`R`
 * (towarowy/pośredni/szybki — goods/passenger/rapid), a real PKP freight
 * setting, not a meaningless flag. When a second colon segment follows, it is
 * the load weight in tonnes: an empty wagon reads `:P:0`, the same wagon
 * loaded with coal reads `:P:48@Coal`. This fell out of testing against live
 * data — the same wagon UIC-style number recurs across a train with different
 * weights and cargo, which only makes sense if that trailing number is a
 * per-instance load, not a fixed property of the wagon.
 *
 * Vehicle photographs and real specs (producer, tare weight, length, max
 * speed): SimRail's own API publishes none of this. `data/railcars.json` is
 * vendored from `simrail/map-v2` (AGPL-3.0) for exactly this — see the
 * "Relationship to simrail/map-v2" section in the README. It only covers
 * locomotives and EMUs (90 of 131 entries have a photo; wagons have none), so
 * wagons and anything not in the table still fall back to the heuristics
 * below and a generated silhouette.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$railcarSpecs$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/simrail/railcarSpecs.ts [app-ssr] (ecmascript)");
;
/** Traction classes, matched longest-prefix-first. */ const TRACTION_RULES = [
    {
        prefix: 'EN',
        category: 'emu'
    },
    {
        prefix: 'ED',
        category: 'emu'
    },
    {
        prefix: 'EP',
        category: 'electric-loco'
    },
    {
        prefix: 'ET',
        category: 'electric-loco'
    },
    {
        prefix: 'EU',
        category: 'electric-loco'
    },
    {
        prefix: 'E6',
        category: 'electric-loco'
    },
    {
        prefix: 'E18',
        category: 'electric-loco'
    },
    {
        prefix: 'SM',
        category: 'diesel-loco'
    },
    {
        prefix: 'SU',
        category: 'diesel-loco'
    },
    {
        prefix: 'ST',
        category: 'diesel-loco'
    },
    {
        prefix: 'SP',
        category: 'diesel-loco'
    }
];
/**
 * Polish freight wagon letter classes. The trailing letters of the type code
 * identify the body, e.g. `412W` is an open wagon, `406Ra` a tank.
 */ const WAGON_SUFFIX_RULES = [
    {
        suffix: 'Ra',
        category: 'tank-wagon'
    },
    {
        suffix: 'R',
        category: 'tank-wagon'
    },
    {
        suffix: 'W',
        category: 'open-wagon'
    },
    {
        suffix: 'V',
        category: 'hopper'
    },
    {
        suffix: 'Z',
        category: 'flat-wagon'
    },
    {
        suffix: 'S',
        category: 'flat-wagon'
    },
    {
        suffix: 'K',
        category: 'open-wagon'
    },
    {
        suffix: 'X',
        category: 'freight-car'
    }
];
const MODEL_NAMES = {
    EN57: 'EN57 „Kibel”',
    EN71: 'EN71',
    EN76: 'EN76 Elf',
    EN96: 'EN96 Elf',
    ED250: 'ED250 Pendolino',
    EP07: 'EP07',
    EP08: 'EP08',
    EP09: 'EP09',
    ET22: 'ET22 „Byk”',
    ET41: 'ET41',
    EU07: 'EU07',
    E186: 'E186 Traxx',
    E6ACT: 'E6ACT Dragon',
    SM42: 'SM42 „Tamara”',
    SU45: 'SU45',
    SU46: 'SU46',
    ST44: 'ST44 „Gagarin”',
    // Czech classes seen on cz1/de1.
    '163': 'ČD 163',
    '363': 'ČD 363',
    '371': 'ČD 371'
};
function parseCargo(token) {
    if (!token) return null;
    // `RandomContainer2x40`, `GasContainer3x20`, `RandomContainerAll`, `Coal`…
    const containerMatch = /^(Random|Gas)Container(.*)$/i.exec(token);
    if (containerMatch) {
        const detail = containerMatch[2] && containerMatch[2] !== 'All' ? containerMatch[2] : null;
        return {
            kind: containerMatch[1]?.toLowerCase() === 'gas' ? 'gas' : 'containers',
            detail: detail ? detail.replace(/x/i, '×') : null
        };
    }
    const simple = {
        coal: 'coal',
        ballast: 'ballast',
        sand: 'sand',
        woodlogs: 'wood',
        petrol: 'petrol',
        ethanol: 'ethanol'
    };
    return {
        kind: simple[token.toLowerCase()] ?? 'other',
        detail: null
    };
}
function isBrakeRegime(value) {
    return value === 'G' || value === 'P' || value === 'R';
}
/** `"48"` -> 48. Guards against a malformed or missing segment. */ function parseLoadWeight(token) {
    if (!token) return null;
    const digits = token.replace(/[^0-9]/g, '');
    if (!digits) return null;
    const value = Number(digits);
    return Number.isFinite(value) ? value : null;
}
function parseVehicle(raw) {
    // 1. Cargo lives after '@'.
    const [beforeCargo = raw, cargoToken] = raw.split('@');
    const cargo = parseCargo(cargoToken);
    // 2. Brake regime and load weight live after ':' — see the module note above.
    const colonParts = beforeCargo.split(':');
    const main = (colonParts[0] ?? beforeCargo).trim();
    const brakeRegime = isBrakeRegime(colonParts[1]) ? colonParts[1] : null;
    const loadWeight = colonParts.length >= 3 ? parseLoadWeight(colonParts[2]) : null;
    // 3. The family segment is redundant when a type follows it.
    const segments = main.split('/');
    const typePart = (segments.length > 1 ? segments.slice(1).join('/') : segments[0]) ?? main;
    // 4. Separate the type code from the road/UIC number.
    //    "412W_33565300177-6" -> 412W + 33565300177-6
    //    "EN57-1316"          -> EN57 + 1316
    //    "412W_v4_364-9 Variant" -> 412W + 364-9
    let typeCode;
    let number;
    const underscore = typePart.indexOf('_');
    if (underscore > 0) {
        typeCode = typePart.slice(0, underscore);
        const tail = typePart.slice(underscore + 1).replace(/\s*Variant\s*$/i, '');
        // Skin variants add a `v4_` segment before the real number.
        number = tail.replace(/^v\d+_/i, '') || null;
    } else {
        const dash = typePart.lastIndexOf('-');
        if (dash > 0) {
            typeCode = typePart.slice(0, dash);
            number = typePart.slice(dash + 1) || null;
        } else {
            typeCode = typePart;
            number = null;
        }
    }
    typeCode = typeCode.trim();
    const upper = typeCode.toUpperCase();
    // 5. Category: traction prefixes first, then wagon body letters.
    const traction = [
        ...TRACTION_RULES
    ].sort((a, b)=>b.prefix.length - a.prefix.length).find((r)=>upper.startsWith(r.prefix));
    let category;
    if (traction) {
        category = traction.category;
    } else if (/^\d{3}$/.test(typeCode)) {
        // Bare three-digit class — Czech/Slovak numbering, e.g. 163, 363, 371.
        category = 'electric-loco';
    } else {
        const wagon = WAGON_SUFFIX_RULES.find((r)=>typeCode.endsWith(r.suffix));
        category = wagon?.category ?? (cargo ? 'freight-car' : 'passenger-car');
    }
    const isTraction = category === 'emu' || category === 'electric-loco' || category === 'diesel-loco';
    // 6. Real specs, when this exact unit is in the vendored table. `main` is
    // the live `family/type` string, which is exactly how the table keys it.
    const spec = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$railcarSpecs$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["lookupRailcarSpec"])(main);
    const imageUrl = spec ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$railcarSpecs$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["railcarImageUrl"])(spec) : null;
    return {
        raw,
        typeCode,
        model: MODEL_NAMES[upper] ?? typeCode,
        number,
        category,
        cargo,
        brakeRegime,
        loadWeight,
        isTraction,
        spec,
        imageUrl
    };
}
function parseConsist(vehicles) {
    return vehicles.map(parseVehicle);
}
function leadVehicle(vehicles) {
    const consist = parseConsist(vehicles);
    return consist.find((v)=>v.isTraction) ?? consist[0] ?? null;
}
const CATEGORY_COLORS = {
    emu: '#38bdf8',
    'electric-loco': '#a78bfa',
    'diesel-loco': '#fb923c',
    'passenger-car': '#94a3b8',
    'open-wagon': '#78716c',
    hopper: '#a8a29e',
    'flat-wagon': '#64748b',
    'tank-wagon': '#0ea5e9',
    'freight-car': '#78716c',
    unknown: '#71717a'
};
}),
"[project]/src/components/vehicles/VehicleArt.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "VehicleArt",
    ()=>VehicleArt
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$vehicles$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/simrail/vehicles.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
function VehicleArt({ vehicle, className, animated }) {
    const [photoFailed, setPhotoFailed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    if (vehicle.imageUrl && !photoFailed) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].img, {
            src: vehicle.imageUrl,
            alt: vehicle.model,
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('w-full rounded-md object-cover', className),
            initial: animated ? {
                opacity: 0,
                x: -12
            } : false,
            animate: animated ? {
                opacity: 1,
                x: 0
            } : undefined,
            transition: {
                duration: 0.45,
                ease: [
                    0.22,
                    1,
                    0.36,
                    1
                ]
            },
            onError: ()=>setPhotoFailed(true)
        }, void 0, false, {
            fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
            lineNumber: 30,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(GeneratedVehicleArt, {
        vehicle: vehicle,
        className: className,
        animated: animated
    }, void 0, false, {
        fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
        lineNumber: 42,
        columnNumber: 10
    }, this);
}
function GeneratedVehicleArt({ vehicle, className, animated }) {
    const color = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$vehicles$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CATEGORY_COLORS"][vehicle.category];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].svg, {
        viewBox: "0 0 200 64",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('w-full', className),
        fill: "none",
        role: "img",
        "aria-label": vehicle.model,
        initial: animated ? {
            opacity: 0,
            x: -12
        } : false,
        animate: animated ? {
            opacity: 1,
            x: 0
        } : undefined,
        transition: {
            duration: 0.45,
            ease: [
                0.22,
                1,
                0.36,
                1
            ]
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("defs", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("linearGradient", {
                        id: `veh-body-${vehicle.category}`,
                        x1: "0",
                        y1: "0",
                        x2: "0",
                        y2: "1",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                offset: "0%",
                                stopColor: color,
                                stopOpacity: "0.9"
                            }, void 0, false, {
                                fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                                lineNumber: 61,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                offset: "55%",
                                stopColor: color,
                                stopOpacity: "0.55"
                            }, void 0, false, {
                                fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                                lineNumber: 62,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                offset: "100%",
                                stopColor: color,
                                stopOpacity: "0.3"
                            }, void 0, false, {
                                fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                                lineNumber: 63,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                        lineNumber: 60,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("linearGradient", {
                        id: `veh-glass-${vehicle.category}`,
                        x1: "0",
                        y1: "0",
                        x2: "1",
                        y2: "1",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                offset: "0%",
                                stopColor: "#ffffff",
                                stopOpacity: "0.55"
                            }, void 0, false, {
                                fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                                lineNumber: 66,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                offset: "100%",
                                stopColor: "#ffffff",
                                stopOpacity: "0.15"
                            }, void 0, false, {
                                fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                                lineNumber: 67,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                        lineNumber: 65,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                lineNumber: 59,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "0",
                y: "56",
                width: "200",
                height: "1.5",
                rx: "0.75",
                fill: "currentColor",
                opacity: "0.18"
            }, void 0, false, {
                fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                lineNumber: 72,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Shape, {
                vehicle: vehicle
            }, void 0, false, {
                fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                lineNumber: 74,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
        lineNumber: 49,
        columnNumber: 5
    }, this);
}
/** Body style per category — the wagon types come straight from the API data. */ function Shape({ vehicle }) {
    const c = vehicle.category;
    switch(c){
        case 'emu':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(EmuShape, {
                category: c
            }, void 0, false, {
                fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                lineNumber: 84,
                columnNumber: 14
            }, this);
        case 'electric-loco':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ElectricLocoShape, {
                category: c
            }, void 0, false, {
                fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                lineNumber: 86,
                columnNumber: 14
            }, this);
        case 'diesel-loco':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(DieselLocoShape, {
                category: c
            }, void 0, false, {
                fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                lineNumber: 88,
                columnNumber: 14
            }, this);
        case 'tank-wagon':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TankWagonShape, {
                category: c
            }, void 0, false, {
                fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                lineNumber: 90,
                columnNumber: 14
            }, this);
        case 'hopper':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(HopperShape, {
                category: c
            }, void 0, false, {
                fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                lineNumber: 92,
                columnNumber: 14
            }, this);
        case 'flat-wagon':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(FlatWagonShape, {
                category: c,
                cargo: vehicle.cargo?.kind ?? null
            }, void 0, false, {
                fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                lineNumber: 94,
                columnNumber: 14
            }, this);
        case 'open-wagon':
        case 'freight-car':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(OpenWagonShape, {
                category: c
            }, void 0, false, {
                fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                lineNumber: 97,
                columnNumber: 14
            }, this);
        default:
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(PassengerCarShape, {
                category: c
            }, void 0, false, {
                fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                lineNumber: 99,
                columnNumber: 14
            }, this);
    }
}
function Bogies({ positions }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
        children: positions.map((x)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: x,
                        cy: 52,
                        r: 4,
                        fill: "#3f3f46",
                        stroke: "#52525b",
                        strokeWidth: "1"
                    }, void 0, false, {
                        fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                        lineNumber: 110,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: x + 11,
                        cy: 52,
                        r: 4,
                        fill: "#3f3f46",
                        stroke: "#52525b",
                        strokeWidth: "1"
                    }, void 0, false, {
                        fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                        lineNumber: 111,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        x: x - 3,
                        y: 46,
                        width: 20,
                        height: 4,
                        rx: "1.5",
                        fill: "#27272a"
                    }, void 0, false, {
                        fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                        lineNumber: 112,
                        columnNumber: 11
                    }, this)
                ]
            }, x, true, {
                fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                lineNumber: 109,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
        lineNumber: 107,
        columnNumber: 5
    }, this);
}
/** Pantograph, drawn folded-up as on a running electric unit. */ function Pantograph({ x }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
        stroke: "#a1a1aa",
        strokeWidth: "1.2",
        fill: "none",
        strokeLinecap: "round",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: `M ${x} 18 L ${x + 8} 8 L ${x + 18} 8`
            }, void 0, false, {
                fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                lineNumber: 123,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: `M ${x + 16} 18 L ${x + 8} 8`
            }, void 0, false, {
                fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                lineNumber: 124,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: x + 4,
                y: 6,
                width: 18,
                height: 1.6,
                rx: "0.8",
                fill: "#d4d4d8",
                stroke: "none"
            }, void 0, false, {
                fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                lineNumber: 125,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
        lineNumber: 122,
        columnNumber: 5
    }, this);
}
function EmuShape({ category }) {
    const fill = `url(#veh-body-${category})`;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Pantograph, {
                x: 78
            }, void 0, false, {
                fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                lineNumber: 134,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M 8 46 L 8 28 Q 10 20 22 19 L 178 19 Q 190 20 192 28 L 192 46 Z",
                fill: fill,
                stroke: "currentColor",
                strokeOpacity: "0.25",
                strokeWidth: "0.8"
            }, void 0, false, {
                fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                lineNumber: 136,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M 12 27 Q 14 23 22 22.5 L 34 22.5 L 34 32 L 12 32 Z",
                fill: `url(#veh-glass-${category})`
            }, void 0, false, {
                fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                lineNumber: 144,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M 188 27 Q 186 23 178 22.5 L 166 22.5 L 166 32 L 188 32 Z",
                fill: `url(#veh-glass-${category})`
            }, void 0, false, {
                fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                lineNumber: 145,
                columnNumber: 7
            }, this),
            [
                44,
                62,
                80,
                98,
                116,
                134,
                152
            ].map((x)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                    x: x,
                    y: 24,
                    width: 12,
                    height: 9,
                    rx: "1.5",
                    fill: `url(#veh-glass-${category})`
                }, x, false, {
                    fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                    lineNumber: 148,
                    columnNumber: 9
                }, this)),
            [
                38,
                158
            ].map((x)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                    x: x,
                    y: 22,
                    width: 4,
                    height: 22,
                    rx: "1",
                    fill: "#000000",
                    opacity: "0.25"
                }, x, false, {
                    fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                    lineNumber: 152,
                    columnNumber: 9
                }, this)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "8",
                y: "42",
                width: "184",
                height: "4",
                fill: "#000000",
                opacity: "0.2"
            }, void 0, false, {
                fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                lineNumber: 154,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Bogies, {
                positions: [
                    24,
                    84,
                    152
                ]
            }, void 0, false, {
                fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                lineNumber: 155,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
        lineNumber: 133,
        columnNumber: 5
    }, this);
}
function ElectricLocoShape({ category }) {
    const fill = `url(#veh-body-${category})`;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Pantograph, {
                x: 48
            }, void 0, false, {
                fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                lineNumber: 164,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Pantograph, {
                x: 124
            }, void 0, false, {
                fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                lineNumber: 165,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M 22 46 L 22 24 Q 24 18 34 17 L 166 17 Q 176 18 178 24 L 178 46 Z",
                fill: fill,
                stroke: "currentColor",
                strokeOpacity: "0.25",
                strokeWidth: "0.8"
            }, void 0, false, {
                fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                lineNumber: 166,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M 26 25 Q 28 21 36 20.5 L 50 20.5 L 50 30 L 26 30 Z",
                fill: `url(#veh-glass-${category})`
            }, void 0, false, {
                fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                lineNumber: 174,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M 174 25 Q 172 21 164 20.5 L 150 20.5 L 150 30 L 174 30 Z",
                fill: `url(#veh-glass-${category})`
            }, void 0, false, {
                fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                lineNumber: 175,
                columnNumber: 7
            }, this),
            [
                62,
                72,
                82,
                118,
                128,
                138
            ].map((x)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                    x: x,
                    y: 24,
                    width: 5,
                    height: 14,
                    rx: "1",
                    fill: "#000000",
                    opacity: "0.22"
                }, x, false, {
                    fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                    lineNumber: 178,
                    columnNumber: 9
                }, this)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "22",
                y: "42",
                width: "156",
                height: "4",
                fill: "#000000",
                opacity: "0.22"
            }, void 0, false, {
                fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                lineNumber: 180,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Bogies, {
                positions: [
                    38,
                    140
                ]
            }, void 0, false, {
                fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                lineNumber: 181,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
        lineNumber: 163,
        columnNumber: 5
    }, this);
}
function DieselLocoShape({ category }) {
    const fill = `url(#veh-body-${category})`;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M 20 46 L 20 30 L 76 30 L 76 20 Q 78 17 86 17 L 116 17 Q 124 17 126 20 L 126 30 L 180 30 L 180 46 Z",
                fill: fill,
                stroke: "currentColor",
                strokeOpacity: "0.25",
                strokeWidth: "0.8"
            }, void 0, false, {
                fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                lineNumber: 191,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "84",
                y: "21",
                width: "30",
                height: "8",
                rx: "1.5",
                fill: `url(#veh-glass-${category})`
            }, void 0, false, {
                fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                lineNumber: 198,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "44",
                y: "26",
                width: "7",
                height: "5",
                rx: "1",
                fill: "#3f3f46"
            }, void 0, false, {
                fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                lineNumber: 200,
                columnNumber: 7
            }, this),
            [
                30,
                40,
                140,
                150,
                160
            ].map((x)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                    x: x,
                    y: 33,
                    width: 6,
                    height: 8,
                    rx: "1",
                    fill: "#000000",
                    opacity: "0.24"
                }, x, false, {
                    fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                    lineNumber: 203,
                    columnNumber: 9
                }, this)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "20",
                y: "42",
                width: "160",
                height: "4",
                fill: "#000000",
                opacity: "0.22"
            }, void 0, false, {
                fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                lineNumber: 205,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Bogies, {
                positions: [
                    36,
                    140
                ]
            }, void 0, false, {
                fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                lineNumber: 206,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
        lineNumber: 189,
        columnNumber: 5
    }, this);
}
function PassengerCarShape({ category }) {
    const fill = `url(#veh-body-${category})`;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "12",
                y: "19",
                width: "176",
                height: "27",
                rx: "3",
                fill: fill,
                stroke: "currentColor",
                strokeOpacity: "0.25",
                strokeWidth: "0.8"
            }, void 0, false, {
                fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                lineNumber: 215,
                columnNumber: 7
            }, this),
            [
                24,
                42,
                60,
                78,
                96,
                114,
                132,
                150,
                168
            ].map((x)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                    x: x,
                    y: 24,
                    width: 12,
                    height: 9,
                    rx: "1.5",
                    fill: `url(#veh-glass-${category})`
                }, x, false, {
                    fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                    lineNumber: 227,
                    columnNumber: 9
                }, this)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "12",
                y: "42",
                width: "176",
                height: "4",
                fill: "#000000",
                opacity: "0.2"
            }, void 0, false, {
                fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                lineNumber: 229,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Bogies, {
                positions: [
                    30,
                    148
                ]
            }, void 0, false, {
                fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                lineNumber: 230,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
        lineNumber: 214,
        columnNumber: 5
    }, this);
}
/** Open wagon / gondola — the `…W` classes, typically coal or ballast. */ function OpenWagonShape({ category }) {
    const fill = `url(#veh-body-${category})`;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M 14 46 L 14 26 L 186 26 L 186 46 Z",
                fill: fill,
                stroke: "currentColor",
                strokeOpacity: "0.25",
                strokeWidth: "0.8"
            }, void 0, false, {
                fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                lineNumber: 240,
                columnNumber: 7
            }, this),
            [
                30,
                52,
                74,
                96,
                118,
                140,
                162
            ].map((x)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                    x: x,
                    y: 26,
                    width: 3,
                    height: 20,
                    fill: "#000000",
                    opacity: "0.2"
                }, x, false, {
                    fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                    lineNumber: 248,
                    columnNumber: 9
                }, this)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "14",
                y: "26",
                width: "172",
                height: "2.5",
                fill: "#ffffff",
                opacity: "0.15"
            }, void 0, false, {
                fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                lineNumber: 250,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Bogies, {
                positions: [
                    30,
                    148
                ]
            }, void 0, false, {
                fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                lineNumber: 251,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
        lineNumber: 239,
        columnNumber: 5
    }, this);
}
/** Self-discharging hopper — the `…V` classes. Sloped underframe. */ function HopperShape({ category }) {
    const fill = `url(#veh-body-${category})`;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M 14 24 L 186 24 L 186 38 L 168 48 L 32 48 L 14 38 Z",
                fill: fill,
                stroke: "currentColor",
                strokeOpacity: "0.25",
                strokeWidth: "0.8"
            }, void 0, false, {
                fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                lineNumber: 261,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "14",
                y: "24",
                width: "172",
                height: "2.5",
                fill: "#ffffff",
                opacity: "0.15"
            }, void 0, false, {
                fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                lineNumber: 268,
                columnNumber: 7
            }, this),
            [
                60,
                100,
                140
            ].map((x)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: `M ${x} 38 L ${x + 12} 38 L ${x + 7} 46 L ${x + 5} 46 Z`,
                    fill: "#000000",
                    opacity: "0.25"
                }, x, false, {
                    fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                    lineNumber: 270,
                    columnNumber: 9
                }, this)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Bogies, {
                positions: [
                    26,
                    152
                ]
            }, void 0, false, {
                fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                lineNumber: 272,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
        lineNumber: 260,
        columnNumber: 5
    }, this);
}
/** Tank wagon — the `…Ra` classes. Cylindrical barrel with end domes. */ function TankWagonShape({ category }) {
    const fill = `url(#veh-body-${category})`;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "12",
                y: "44",
                width: "176",
                height: "3",
                rx: "1.5",
                fill: "#000000",
                opacity: "0.3"
            }, void 0, false, {
                fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                lineNumber: 282,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "18",
                y: "24",
                width: "164",
                height: "20",
                rx: "10",
                fill: fill,
                stroke: "currentColor",
                strokeOpacity: "0.25",
                strokeWidth: "0.8"
            }, void 0, false, {
                fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                lineNumber: 283,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "26",
                y: "27",
                width: "148",
                height: "2.5",
                rx: "1.25",
                fill: "#ffffff",
                opacity: "0.22"
            }, void 0, false, {
                fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                lineNumber: 295,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "92",
                y: "19",
                width: "16",
                height: "6",
                rx: "1.5",
                fill: "#3f3f46"
            }, void 0, false, {
                fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                lineNumber: 297,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "88",
                y: "17.5",
                width: "24",
                height: "2",
                rx: "1",
                fill: "#52525b"
            }, void 0, false, {
                fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                lineNumber: 298,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Bogies, {
                positions: [
                    30,
                    148
                ]
            }, void 0, false, {
                fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                lineNumber: 299,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
        lineNumber: 281,
        columnNumber: 5
    }, this);
}
/** Container flat — the `…Z` classes. Stacks boxes when carrying containers. */ function FlatWagonShape({ category, cargo }) {
    const fill = `url(#veh-body-${category})`;
    const hasBoxes = cargo === 'containers' || cargo === 'gas';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
        children: [
            hasBoxes && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        x: "26",
                        y: "20",
                        width: "70",
                        height: "20",
                        rx: "1.5",
                        fill: "#3f6212",
                        opacity: "0.85"
                    }, void 0, false, {
                        fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                        lineNumber: 313,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        x: "102",
                        y: "20",
                        width: "70",
                        height: "20",
                        rx: "1.5",
                        fill: "#7c2d12",
                        opacity: "0.85"
                    }, void 0, false, {
                        fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                        lineNumber: 314,
                        columnNumber: 11
                    }, this),
                    [
                        34,
                        42,
                        50,
                        58,
                        66,
                        74,
                        82,
                        110,
                        118,
                        126,
                        134,
                        142,
                        150,
                        158
                    ].map((x)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            x: x,
                            y: 22,
                            width: 1.5,
                            height: 16,
                            fill: "#000000",
                            opacity: "0.28"
                        }, x, false, {
                            fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                            lineNumber: 316,
                            columnNumber: 13
                        }, this))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                lineNumber: 312,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "12",
                y: "40",
                width: "176",
                height: "6",
                rx: "1",
                fill: fill,
                stroke: "currentColor",
                strokeOpacity: "0.25",
                strokeWidth: "0.8"
            }, void 0, false, {
                fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                lineNumber: 320,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Bogies, {
                positions: [
                    28,
                    150
                ]
            }, void 0, false, {
                fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
                lineNumber: 321,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/vehicles/VehicleArt.tsx",
        lineNumber: 310,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/lib/simrail/client.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ApiError",
    ()=>ApiError,
    "fetchGameTime",
    ()=>fetchGameTime,
    "fetchPositions",
    ()=>fetchPositions,
    "fetchServers",
    ()=>fetchServers,
    "fetchStations",
    ()=>fetchStations,
    "fetchSteamProfiles",
    ()=>fetchSteamProfiles,
    "fetchTimetable",
    ()=>fetchTimetable,
    "fetchTimezone",
    ()=>fetchTimezone,
    "fetchTrains",
    ()=>fetchTrains
]);
class ApiError extends Error {
    status;
    constructor(message, status){
        super(message), this.status = status;
        this.name = 'ApiError';
    }
}
async function request(path, signal) {
    const response = await fetch(path, {
        signal,
        headers: {
            Accept: 'application/json'
        }
    });
    if (!response.ok) {
        let detail = `Request failed (${response.status})`;
        try {
            const body = await response.json();
            if (body.error) detail = body.error;
        } catch  {
        /* non-JSON error body — keep the generic message */ }
        throw new ApiError(detail, response.status);
    }
    return await response.json();
}
/**
 * Unwraps the `{ result, data }` envelope used by the panel endpoints.
 * `result: false` is a soft failure upstream, not an HTTP error.
 */ function unwrap(envelope, resource) {
    if (!envelope?.result) {
        throw new ApiError(envelope?.description ?? `SimRail rejected the ${resource} request`, 502);
    }
    return envelope.data;
}
const qs = (params)=>{
    const search = new URLSearchParams();
    for (const [key, value] of Object.entries(params)){
        if (value) search.set(key, value);
    }
    const s = search.toString();
    return s ? `?${s}` : '';
};
async function fetchServers(signal) {
    const envelope = await request('/api/simrail/servers', signal);
    return unwrap(envelope, 'servers');
}
async function fetchStations(server, signal) {
    const envelope = await request(`/api/simrail/stations${qs({
        server
    })}`, signal);
    return unwrap(envelope, 'stations');
}
async function fetchTrains(server, signal) {
    const envelope = await request(`/api/simrail/trains${qs({
        server
    })}`, signal);
    return unwrap(envelope, 'trains');
}
async function fetchPositions(server, signal) {
    // This endpoint omits `result` in practice, so treat a bare array as valid.
    const body = await request(`/api/simrail/positions${qs({
        server
    })}`, signal);
    return Array.isArray(body) ? body : body.data ?? [];
}
async function fetchGameTime(server, signal) {
    return request(`/api/simrail/time${qs({
        server
    })}`, signal);
}
async function fetchTimezone(server, signal) {
    return request(`/api/simrail/timezone${qs({
        server
    })}`, signal);
}
async function fetchTimetable(server, train, signal) {
    const body = await request(`/api/simrail/timetable${qs({
        server,
        train
    })}`, signal);
    return body?.[0] ?? null;
}
/**
 * `/api/steam` caps how many ids it will resolve in one call — Cloudflare
 * Workers limit outbound `fetch` calls per invocation, and the keyless
 * community-XML path behind that route makes one per id. Splitting a busy
 * server's full roster into chunks and firing them as separate requests
 * (each its own Worker invocation, each under that cap) resolves everyone
 * instead of silently truncating to the first N.
 */ const STEAM_CHUNK_SIZE = 40;
async function fetchSteamProfiles(steamIds, signal) {
    if (steamIds.length === 0) return [];
    const chunks = [];
    for(let i = 0; i < steamIds.length; i += STEAM_CHUNK_SIZE){
        chunks.push(steamIds.slice(i, i + STEAM_CHUNK_SIZE));
    }
    const responses = await Promise.all(chunks.map((chunk)=>request(`/api/steam?ids=${chunk.join(',')}`, signal)));
    return responses.flatMap((body)=>body.profiles);
}
}),
"[project]/src/lib/simrail/normalize.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "applyPositions",
    ()=>applyPositions,
    "computeDelay",
    ()=>computeDelay,
    "formatVehicle",
    ()=>formatVehicle,
    "normalizeServer",
    ()=>normalizeServer,
    "normalizeStation",
    ()=>normalizeStation,
    "normalizeTimetable",
    ()=>normalizeTimetable,
    "normalizeTrain",
    ()=>normalizeTrain,
    "primaryVehicle",
    ()=>primaryVehicle
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$geo$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/simrail/geo.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$signals$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/simrail/signals.ts [app-ssr] (ecmascript)");
;
;
function normalizeServer(raw) {
    return {
        id: raw.id,
        code: raw.ServerCode,
        name: raw.ServerName,
        region: raw.ServerRegion,
        isActive: raw.IsActive
    };
}
function normalizeStation(raw, serverCode) {
    const dispatcher = raw.DispatchedBy?.find((d)=>d.ServerCode === serverCode) ?? null;
    // A present-but-empty SteamId means "bot", same as an absent entry.
    const steamId = dispatcher?.SteamId?.trim() || null;
    const additional = [
        raw.AdditionalImage1URL,
        raw.AdditionalImage2URL
    ].filter((url)=>Boolean(url));
    return {
        id: raw.id,
        name: raw.Name,
        prefix: raw.Prefix,
        difficulty: raw.DifficultyLevel,
        position: {
            lat: raw.Latititude,
            lng: raw.Longitude
        },
        images: {
            main: raw.MainImageURL || null,
            additional
        },
        dispatcherSteamId: steamId,
        isPlayerDispatched: steamId !== null
    };
}
function normalizeTrain(raw, previous, previousBearings) {
    const d = raw.TrainData;
    const position = {
        lat: d.Latititute,
        lng: d.Longitute
    };
    let bearing = previousBearings?.get(raw.id) ?? null;
    const prev = previous?.get(raw.id);
    // Below ~8 m of travel the bearing is dominated by float noise, so we keep
    // the previous heading rather than letting the icon jitter.
    if (prev && (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$geo$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isValidPosition"])(prev) && (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$geo$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isValidPosition"])(position)) {
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$geo$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["distanceMeters"])(prev, position) > 8) {
            bearing = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$geo$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["bearingDegrees"])(prev, position);
        }
    }
    const steamId = d.ControlledBySteamID?.trim() || null;
    const xboxId = d.ControlledByXboxID?.trim() || null;
    return {
        id: raw.id,
        number: raw.TrainNoLocal,
        name: raw.TrainName,
        startStation: raw.StartStation,
        endStation: raw.EndStation,
        vehicles: raw.Vehicles ?? [],
        serverCode: raw.ServerCode,
        isPlayer: raw.Type === 'user' || steamId !== null || xboxId !== null,
        driverSteamId: steamId,
        driverXboxId: xboxId,
        position,
        velocity: Math.max(0, Math.round(d.Velocity ?? 0)),
        inBorderStationArea: d.InBorderStationArea,
        timetableIndex: d.VDDelayedTimetableIndex,
        nextSignal: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$signals$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["parseSignalRef"])(d.SignalInFront, d.DistanceToSignalInFront, d.SignalInFrontSpeed),
        bearing
    };
}
function applyPositions(trains, positions, previous) {
    const byId = new Map(positions.map((p)=>[
            p.id,
            p
        ]));
    return trains.map((train)=>{
        const update = byId.get(train.id);
        if (!update) return train;
        const next = {
            lat: update.Latitude,
            lng: update.Longitude
        };
        const prev = previous?.get(train.id) ?? train.position;
        let bearing = train.bearing;
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$geo$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isValidPosition"])(prev) && (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$geo$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isValidPosition"])(next) && (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$geo$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["distanceMeters"])(prev, next) > 8) {
            bearing = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$geo$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["bearingDegrees"])(prev, next);
        }
        return {
            ...train,
            position: next,
            velocity: Math.max(0, Math.round(update.Velocity)),
            bearing
        };
    });
}
/** `"2024-01-05 20:25:00"` → Date. The API omits any timezone designator. */ function parseGameTime(value) {
    if (!value) return null;
    const normalized = value.trim().replace(' ', 'T');
    const date = new Date(`${normalized}Z`);
    return Number.isNaN(date.getTime()) ? null : date;
}
function normalizeTimetable(raw, currentIndex) {
    const stops = raw.timetable.map((entry, index)=>({
            index,
            name: entry.nameOfPoint,
            displayName: entry.nameForPerson || entry.nameOfPoint,
            pointId: entry.pointId,
            supervisedBy: entry.supervisedBy?.trim() || null,
            arrival: parseGameTime(entry.arrivalTime),
            departure: parseGameTime(entry.departureTime),
            stopType: entry.stopType,
            line: entry.line,
            platform: entry.platform?.trim() || null,
            track: entry.track,
            mileage: entry.mileage,
            maxSpeed: entry.maxSpeed,
            passed: index < currentIndex,
            isCurrent: index === currentIndex
        }));
    return {
        trainNumber: raw.trainNoLocal,
        trainName: raw.trainName,
        startStation: raw.startStation,
        endStation: raw.endStation,
        startsAt: raw.startsAt,
        endsAt: raw.endsAt,
        locoType: raw.locoType,
        length: raw.trainLength,
        weight: raw.trainWeight,
        continuesAs: raw.continuesAs?.trim() || null,
        stops
    };
}
function computeDelay(timetable, timetableIndex, gameTime) {
    const stop = timetable.stops[timetableIndex] ?? timetable.stops.at(-1);
    if (!stop) return null;
    const scheduled = stop.departure ?? stop.arrival;
    if (!scheduled) return null;
    const minutes = Math.round((gameTime.getTime() - scheduled.getTime()) / 60_000);
    let status;
    if (minutes < -1) status = 'early';
    else if (minutes <= 1) status = 'on-time';
    else if (minutes <= 5) status = 'minor';
    else status = 'major';
    return {
        minutes,
        status,
        reference: stop.displayName
    };
}
function formatVehicle(vehicle) {
    const parts = vehicle.split('/');
    return parts.at(-1) ?? vehicle;
}
function primaryVehicle(vehicles) {
    const first = vehicles[0];
    return first ? formatVehicle(first) : null;
}
}),
"[project]/src/lib/simrail/hooks.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POLL_INTERVALS",
    ()=>POLL_INTERVALS,
    "useGameTime",
    ()=>useGameTime,
    "useServers",
    ()=>useServers,
    "useStations",
    ()=>useStations,
    "useSteamProfiles",
    ()=>useSteamProfiles,
    "useTimetable",
    ()=>useTimetable,
    "useTrainProgress",
    ()=>useTrainProgress,
    "useTrains",
    ()=>useTrains
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$swr$2f$dist$2f$index$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/swr/dist/index/index.mjs [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/simrail/client.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$normalize$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/simrail/normalize.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$geo$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/simrail/geo.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
const POLL_INTERVALS = {
    servers: 180_000,
    stations: 45_000,
    trains: 20_000,
    positions: 6_000,
    time: 20_000
};
const swrOptions = {
    revalidateOnFocus: false,
    keepPreviousData: true,
    errorRetryCount: 4
};
function useServers() {
    const { data, error, isLoading } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$swr$2f$dist$2f$index$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"])('servers', ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fetchServers"])().then((raw)=>raw.map(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$normalize$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["normalizeServer"])), {
        ...swrOptions,
        refreshInterval: POLL_INTERVALS.servers
    });
    const servers = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        if (!data) return [];
        // Online first, then grouped by region, then alphabetical.
        return [
            ...data
        ].sort((a, b)=>Number(b.isActive) - Number(a.isActive) || a.region.localeCompare(b.region) || a.code.localeCompare(b.code));
    }, [
        data
    ]);
    return {
        servers,
        error,
        isLoading
    };
}
function useStations(server) {
    const { data, error, isLoading } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$swr$2f$dist$2f$index$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"])(server ? [
        'stations',
        server
    ] : null, ([, code])=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fetchStations"])(code).then((raw)=>raw.map((s)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$normalize$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["normalizeStation"])(s, code))), {
        ...swrOptions,
        refreshInterval: POLL_INTERVALS.stations
    });
    const stations = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>(data ?? []).filter((s)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$geo$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isValidPosition"])(s.position)), [
        data
    ]);
    return {
        stations,
        error,
        isLoading
    };
}
function useTrains(server) {
    const previousPositions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(new Map());
    const previousBearings = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(new Map());
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        previousPositions.current.clear();
        previousBearings.current.clear();
    }, [
        server
    ]);
    const trainsQuery = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$swr$2f$dist$2f$index$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"])(server ? [
        'trains',
        server
    ] : null, ([, code])=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fetchTrains"])(code).then((raw)=>raw.map((t)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$normalize$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["normalizeTrain"])(t, previousPositions.current, previousBearings.current))), {
        ...swrOptions,
        refreshInterval: POLL_INTERVALS.trains
    });
    const positionsQuery = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$swr$2f$dist$2f$index$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"])(server ? [
        'positions',
        server
    ] : null, ([, code])=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fetchPositions"])(code), {
        ...swrOptions,
        refreshInterval: POLL_INTERVALS.positions
    });
    const trains = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        const base = trainsQuery.data ?? [];
        if (base.length === 0) return [];
        const merged = positionsQuery.data ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$normalize$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["applyPositions"])(base, positionsQuery.data, previousPositions.current) : base;
        return merged.filter((train)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$geo$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isValidPosition"])(train.position));
    }, [
        trainsQuery.data,
        positionsQuery.data
    ]);
    // Record this frame's coordinates and heading for the next frame's bearing
    // calculation — and for `normalizeTrain` to fall back to on the next
    // `/trains-open` refresh, so a train that's currently stopped doesn't have
    // its heading wiped just because that poll rebuilds `Train` from scratch.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        for (const train of trains){
            previousPositions.current.set(train.id, train.position);
            if (train.bearing !== null) {
                previousBearings.current.set(train.id, train.bearing);
            }
        }
    }, [
        trains
    ]);
    return {
        trains,
        error: trainsQuery.error ?? positionsQuery.error,
        isLoading: trainsQuery.isLoading
    };
}
function useGameTime(server) {
    const { data } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$swr$2f$dist$2f$index$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"])(server ? [
        'time',
        server
    ] : null, ([, code])=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fetchGameTime"])(code), {
        ...swrOptions,
        refreshInterval: POLL_INTERVALS.time
    });
    const anchor = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (typeof data === 'number') {
            anchor.current = {
                game: data,
                wall: Date.now()
            };
        }
    }, [
        data
    ]);
    const getGameTime = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>()=>{
            if (!anchor.current) return null;
            return new Date(anchor.current.game + (Date.now() - anchor.current.wall));
        }, []);
    return {
        gameTimeMs: data ?? null,
        getGameTime
    };
}
function useTimetable(server, trainNumber) {
    const { data, error, isLoading } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$swr$2f$dist$2f$index$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"])(server && trainNumber ? [
        'timetable',
        server,
        trainNumber
    ] : null, ([, code, train])=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fetchTimetable"])(code, train), {
        ...swrOptions,
        refreshInterval: 0,
        revalidateOnMount: true
    });
    return {
        timetable: data ?? null,
        error,
        isLoading
    };
}
function useTrainProgress(serverCode, train, getGameTime) {
    const { timetable: rawTimetable, isLoading: timetableLoading } = useTimetable(serverCode, train?.number ?? null);
    const timetable = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>rawTimetable ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$normalize$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["normalizeTimetable"])(rawTimetable, train?.timetableIndex ?? 0) : null, [
        rawTimetable,
        train?.timetableIndex
    ]);
    const delay = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        const gameTime = getGameTime();
        if (!timetable || !train || !gameTime) return null;
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$normalize$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["computeDelay"])(timetable, train.timetableIndex, gameTime);
    }, [
        timetable,
        train,
        getGameTime
    ]);
    // The API has no per-stop delay history, only "current delay at the last
    // passed point" — so we build the history ourselves: every live estimate
    // gets recorded under the stop it was measured against, and once the train
    // moves on to the next point that entry stops being overwritten, i.e. it
    // becomes "what the delay was recorded as when passing this stop". Cleared
    // whenever this is pointed at a different train.
    const delayHistoryRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(new Map());
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        delayHistoryRef.current = new Map();
    }, [
        train?.id
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (delay && train) delayHistoryRef.current.set(train.timetableIndex, delay);
    }, [
        delay,
        train
    ]);
    return {
        timetable,
        timetableLoading,
        delay,
        delayHistory: delayHistoryRef.current
    };
}
function useSteamProfiles(steamIds) {
    const key = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        const unique = [
            ...new Set(steamIds.filter((id)=>Boolean(id)))
        ].sort();
        return unique.length > 0 ? unique : null;
    }, [
        steamIds
    ]);
    const { data, isLoading } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$swr$2f$dist$2f$index$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"])(key ? [
        'steam',
        key.join(',')
    ] : null, ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fetchSteamProfiles"])(key), {
        ...swrOptions,
        refreshInterval: 0,
        dedupingInterval: 3_600_000
    });
    const byId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        const map = new Map();
        for (const profile of data ?? [])map.set(profile.steamId, profile);
        return map;
    }, [
        data
    ]);
    return {
        profiles: byId,
        isLoading
    };
}
}),
"[project]/src/components/panels/TrainSheet.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DriverCard",
    ()=>DriverCard,
    "Metric",
    ()=>Metric,
    "NextSignalCard",
    ()=>NextSignalCard,
    "RouteStrip",
    ()=>RouteStrip,
    "TrainSheet",
    ()=>TrainSheet
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.js [app-ssr] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bot$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Bot$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/bot.js [app-ssr] (ecmascript) <export default as Bot>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Calendar$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/calendar.js [app-ssr] (ecmascript) <export default as Calendar>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/clock.js [app-ssr] (ecmascript) <export default as Clock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$crosshair$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Crosshair$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/crosshair.js [app-ssr] (ecmascript) <export default as Crosshair>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$external$2d$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ExternalLink$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/external-link.js [app-ssr] (ecmascript) <export default as ExternalLink>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$factory$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Factory$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/factory.js [app-ssr] (ecmascript) <export default as Factory>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$gamepad$2d$2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Gamepad2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/gamepad-2.js [app-ssr] (ecmascript) <export default as Gamepad2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$gauge$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Gauge$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/gauge.js [app-ssr] (ecmascript) <export default as Gauge>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/lock.js [app-ssr] (ecmascript) <export default as Lock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$locate$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Locate$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/locate.js [app-ssr] (ecmascript) <export default as Locate>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/map-pin.js [app-ssr] (ecmascript) <export default as MapPin>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$maximize$2d$2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Maximize2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/maximize-2.js [app-ssr] (ecmascript) <export default as Maximize2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$route$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Route$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/route.js [app-ssr] (ecmascript) <export default as Route>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$tram$2d$front$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Train$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/tram-front.js [app-ssr] (ecmascript) <export default as Train>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$weight$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Weight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/weight.js [app-ssr] (ecmascript) <export default as Weight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$panel$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/panel.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/primitives.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/button.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$signals$2f$Semaphore$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/signals/Semaphore.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$vehicles$2f$VehicleArt$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/vehicles/VehicleArt.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$hooks$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/simrail/hooks.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$vehicles$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/simrail/vehicles.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$railcarSpecs$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/simrail/railcarSpecs.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$signals$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/simrail/signals.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2f$index$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/lib/i18n/index.tsx [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
function TrainSheet({ train, serverCode, driver, isFollowing, getGameTime, onClose, onFocus, onToggleFollow }) {
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2f$index$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["useT"])();
    const { timetable, timetableLoading, delay, delayHistory } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$hooks$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTrainProgress"])(serverCode, train, getGameTime);
    const lead = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>train ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$vehicles$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["leadVehicle"])(train.vehicles) : null, [
        train
    ]);
    const consist = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>train ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$vehicles$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["parseConsist"])(train.vehicles) : [], [
        train
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$panel$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SidePanel"], {
        open: Boolean(train),
        onClose: onClose,
        label: train?.number ?? 'Train',
        children: train && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                lead && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "relative flex shrink-0 items-end justify-center overflow-hidden px-5 pb-1 pt-5",
                    style: {
                        background: `radial-gradient(120% 90% at 50% 0%, ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$vehicles$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CATEGORY_COLORS"][lead.category]}1f, transparent 72%)`
                    },
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$vehicles$2f$VehicleArt$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["VehicleArt"], {
                        vehicle: lead,
                        animated: true,
                        className: lead.imageUrl ? 'w-[85%] max-w-[20rem]' : 'w-[62%] max-w-[15rem] text-foreground/45 opacity-90'
                    }, void 0, false, {
                        fileName: "[project]/src/components/panels/TrainSheet.tsx",
                        lineNumber: 99,
                        columnNumber: 17
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/panels/TrainSheet.tsx",
                    lineNumber: 89,
                    columnNumber: 15
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$panel$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PanelHeader"], {
                    className: "shrink-0 border-b border-border px-5 pb-4 pt-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-start gap-3 pr-8",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('grid h-11 w-11 shrink-0 place-items-center rounded-xl border', train.isPlayer ? 'border-sky-500/25 bg-sky-500/10 text-sky-500' : 'border-border bg-secondary text-muted-foreground'),
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$tram$2d$front$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Train$3e$__["Train"], {
                                        className: "h-5 w-5"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                        lineNumber: 121,
                                        columnNumber: 19
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                    lineNumber: 113,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "min-w-0 flex-1",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$panel$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PanelTitle"], {
                                            className: "flex items-center gap-2 text-xl",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "tabular",
                                                    children: train.number
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                                    lineNumber: 126,
                                                    columnNumber: 21
                                                }, this),
                                                delay && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Badge"], {
                                                    variant: delay.status === 'major' ? 'danger' : delay.status === 'minor' ? 'warning' : delay.status === 'early' ? 'info' : 'success',
                                                    className: "tabular",
                                                    children: delay.status === 'on-time' ? t.train.onTime : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatDelay"])(delay.minutes)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                                    lineNumber: 128,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                            lineNumber: 125,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$panel$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PanelDescription"], {
                                            className: "truncate",
                                            children: [
                                                train.name,
                                                lead && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-foreground/70",
                                                    children: [
                                                        " · ",
                                                        lead.model
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                                    lineNumber: 146,
                                                    columnNumber: 30
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                            lineNumber: 144,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                    lineNumber: 124,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/panels/TrainSheet.tsx",
                            lineNumber: 112,
                            columnNumber: 15
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-2 pt-1",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Badge"], {
                                    variant: train.isPlayer ? 'info' : 'secondary',
                                    children: train.isPlayer ? t.train.player : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bot$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Bot$3e$__["Bot"], {
                                                className: "h-3 w-3"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                                lineNumber: 157,
                                                columnNumber: 23
                                            }, this),
                                            " ",
                                            t.train.bot
                                        ]
                                    }, void 0, true)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                    lineNumber: 152,
                                    columnNumber: 17
                                }, this),
                                train.inBorderStationArea && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Badge"], {
                                    variant: "outline",
                                    children: t.train.outsideArea
                                }, void 0, false, {
                                    fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                    lineNumber: 162,
                                    columnNumber: 19
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "ml-auto flex items-center gap-1",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                            size: "sm",
                                            variant: isFollowing ? 'default' : 'ghost',
                                            className: "h-7 gap-1.5 px-2 text-xs",
                                            onClick: ()=>onToggleFollow(train),
                                            "aria-pressed": isFollowing,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$locate$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Locate$3e$__["Locate"], {
                                                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('h-3.5 w-3.5', isFollowing && 'animate-pulse')
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                                    lineNumber: 173,
                                                    columnNumber: 21
                                                }, this),
                                                isFollowing ? t.train.following : t.train.follow
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                            lineNumber: 166,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                            size: "icon-sm",
                                            variant: "ghost",
                                            onClick: ()=>onFocus(train),
                                            "aria-label": t.train.centre,
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$crosshair$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Crosshair$3e$__["Crosshair"], {
                                                className: "h-3.5 w-3.5"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                                lineNumber: 182,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                            lineNumber: 176,
                                            columnNumber: 19
                                        }, this),
                                        serverCode && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                            size: "icon-sm",
                                            variant: "ghost",
                                            asChild: true,
                                            "aria-label": t.train.liveView,
                                            title: t.train.liveView,
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                href: `/${serverCode}/train/${train.number}`,
                                                target: "_blank",
                                                rel: "noopener noreferrer",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$maximize$2d$2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Maximize2$3e$__["Maximize2"], {
                                                    className: "h-3.5 w-3.5"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                                    lineNumber: 197,
                                                    columnNumber: 25
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                                lineNumber: 192,
                                                columnNumber: 23
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                            lineNumber: 185,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                    lineNumber: 165,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/panels/TrainSheet.tsx",
                            lineNumber: 151,
                            columnNumber: 15
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/panels/TrainSheet.tsx",
                    lineNumber: 111,
                    columnNumber: 13
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ScrollArea"], {
                    className: "flex-1",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col gap-5 px-5 py-5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(DriverCard, {
                                train: train,
                                driver: driver
                            }, void 0, false, {
                                fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                lineNumber: 207,
                                columnNumber: 17
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(RouteStrip, {
                                train: train
                            }, void 0, false, {
                                fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                lineNumber: 209,
                                columnNumber: 17
                            }, this),
                            lead?.spec && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(LeadSpecCard, {
                                spec: lead.spec
                            }, void 0, false, {
                                fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                lineNumber: 211,
                                columnNumber: 32
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-2 gap-2.5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Metric, {
                                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$gauge$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Gauge$3e$__["Gauge"], {
                                            className: "h-3.5 w-3.5"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                            lineNumber: 215,
                                            columnNumber: 27
                                        }, this),
                                        label: t.train.speed,
                                        value: `${train.velocity}`,
                                        unit: "km/h",
                                        emphasis: true
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                        lineNumber: 214,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Metric, {
                                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$route$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Route$3e$__["Route"], {
                                            className: "h-3.5 w-3.5"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                            lineNumber: 222,
                                            columnNumber: 27
                                        }, this),
                                        label: t.train.heading,
                                        value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["compassPoint"])(train.bearing),
                                        unit: train.bearing !== null ? `${Math.round(train.bearing)}°` : undefined
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                        lineNumber: 221,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                lineNumber: 213,
                                columnNumber: 17
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(NextSignalCard, {
                                train: train
                            }, void 0, false, {
                                fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                lineNumber: 229,
                                columnNumber: 17
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Separator"], {}, void 0, false, {
                                fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                lineNumber: 231,
                                columnNumber: 17
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TimetableSection, {
                                loading: timetableLoading,
                                timetable: timetable,
                                currentIndex: train.timetableIndex,
                                delayHistory: delayHistory
                            }, void 0, false, {
                                fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                lineNumber: 233,
                                columnNumber: 17
                            }, this),
                            consist.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Separator"], {}, void 0, false, {
                                        fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                        lineNumber: 242,
                                        columnNumber: 21
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                        className: "flex flex-col gap-2.5",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SectionLabel, {
                                                icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$weight$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Weight$3e$__["Weight"], {
                                                    className: "h-3.5 w-3.5"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                                    lineNumber: 244,
                                                    columnNumber: 43
                                                }, this),
                                                children: [
                                                    t.train.consist,
                                                    " (",
                                                    consist.length,
                                                    ")"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                                lineNumber: 244,
                                                columnNumber: 23
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                className: "flex flex-col gap-1.5",
                                                children: consist.map((vehicle, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].li, {
                                                        initial: {
                                                            opacity: 0,
                                                            y: 6
                                                        },
                                                        animate: {
                                                            opacity: 1,
                                                            y: 0
                                                        },
                                                        transition: {
                                                            delay: Math.min(index * 0.025, 0.3),
                                                            duration: 0.22,
                                                            ease: [
                                                                0.22,
                                                                1,
                                                                0.36,
                                                                1
                                                            ]
                                                        },
                                                        className: "flex items-center gap-2.5 rounded-lg border border-border bg-secondary/40 px-2.5 py-1.5",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "w-16 shrink-0",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$vehicles$2f$VehicleArt$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["VehicleArt"], {
                                                                    vehicle: vehicle,
                                                                    className: "text-foreground/45"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                                                    lineNumber: 262,
                                                                    columnNumber: 31
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                                                lineNumber: 261,
                                                                columnNumber: 29
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "min-w-0 flex-1",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "block truncate text-[12px] font-medium",
                                                                        children: vehicle.model
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                                                        lineNumber: 265,
                                                                        columnNumber: 31
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "block truncate font-mono text-[10px] text-muted-foreground",
                                                                        children: vehicle.number ?? '—'
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                                                        lineNumber: 268,
                                                                        columnNumber: 31
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                                                lineNumber: 264,
                                                                columnNumber: 29
                                                            }, this),
                                                            vehicle.cargo && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "shrink-0 rounded-md bg-foreground/[0.06] px-1.5 py-0.5 text-[10px] text-muted-foreground",
                                                                title: vehicle.loadWeight ? `${t.train.loadWeight}: ${vehicle.loadWeight} t` : undefined,
                                                                children: [
                                                                    cargoLabel(vehicle.cargo.kind, t),
                                                                    vehicle.cargo.detail ? ` ${vehicle.cargo.detail}` : vehicle.loadWeight ? ` ${vehicle.loadWeight} t` : ''
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                                                lineNumber: 274,
                                                                columnNumber: 31
                                                            }, this),
                                                            vehicle.brakeRegime && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "grid h-4 w-4 shrink-0 place-items-center rounded border border-border font-mono text-[9px] font-semibold text-muted-foreground",
                                                                title: `${t.train.brakeRegime}: ${vehicle.brakeRegime}`,
                                                                children: vehicle.brakeRegime
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                                                lineNumber: 292,
                                                                columnNumber: 31
                                                            }, this),
                                                            vehicle.isTraction && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "h-1.5 w-1.5 shrink-0 rounded-full",
                                                                style: {
                                                                    background: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$vehicles$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CATEGORY_COLORS"][vehicle.category]
                                                                },
                                                                title: t.train.traction
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                                                lineNumber: 301,
                                                                columnNumber: 31
                                                            }, this)
                                                        ]
                                                    }, `${vehicle.raw}-${index}`, true, {
                                                        fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                                        lineNumber: 250,
                                                        columnNumber: 27
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                                lineNumber: 248,
                                                columnNumber: 23
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                        lineNumber: 243,
                                        columnNumber: 21
                                    }, this)
                                ]
                            }, void 0, true)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/panels/TrainSheet.tsx",
                        lineNumber: 206,
                        columnNumber: 15
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/panels/TrainSheet.tsx",
                    lineNumber: 205,
                    columnNumber: 13
                }, this)
            ]
        }, void 0, true)
    }, void 0, false, {
        fileName: "[project]/src/components/panels/TrainSheet.tsx",
        lineNumber: 84,
        columnNumber: 5
    }, this);
}
function DriverCard({ train, driver }) {
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2f$index$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["useT"])();
    if (!train.isPlayer) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-3 rounded-xl border border-border bg-secondary/40 p-3",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid h-10 w-10 place-items-center rounded-full bg-secondary text-muted-foreground",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bot$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Bot$3e$__["Bot"], {
                        className: "h-5 w-5"
                    }, void 0, false, {
                        fileName: "[project]/src/components/panels/TrainSheet.tsx",
                        lineNumber: 330,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/panels/TrainSheet.tsx",
                    lineNumber: 329,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "min-w-0",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-sm font-medium",
                            children: t.train.aiDriver
                        }, void 0, false, {
                            fileName: "[project]/src/components/panels/TrainSheet.tsx",
                            lineNumber: 333,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-xs text-muted-foreground",
                            children: t.train.aiDriverDesc
                        }, void 0, false, {
                            fileName: "[project]/src/components/panels/TrainSheet.tsx",
                            lineNumber: 334,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/panels/TrainSheet.tsx",
                    lineNumber: 332,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/panels/TrainSheet.tsx",
            lineNumber: 328,
            columnNumber: 7
        }, this);
    }
    // Xbox players have no SteamID, so there is no profile to resolve — but they
    // are still human and must not be shown as a bot.
    if (!train.driverSteamId) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/[0.06] p-3",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid h-10 w-10 place-items-center rounded-full bg-emerald-500/10 text-emerald-500",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$gamepad$2d$2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Gamepad2$3e$__["Gamepad2"], {
                        className: "h-5 w-5"
                    }, void 0, false, {
                        fileName: "[project]/src/components/panels/TrainSheet.tsx",
                        lineNumber: 346,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/panels/TrainSheet.tsx",
                    lineNumber: 345,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "min-w-0",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-sm font-medium",
                            children: t.train.xbox
                        }, void 0, false, {
                            fileName: "[project]/src/components/panels/TrainSheet.tsx",
                            lineNumber: 349,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-xs text-muted-foreground",
                            children: t.train.xboxDesc
                        }, void 0, false, {
                            fileName: "[project]/src/components/panels/TrainSheet.tsx",
                            lineNumber: 350,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/panels/TrainSheet.tsx",
                    lineNumber: 348,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/panels/TrainSheet.tsx",
            lineNumber: 344,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
        initial: {
            opacity: 0,
            y: 6
        },
        animate: {
            opacity: 1,
            y: 0
        },
        transition: {
            duration: 0.25,
            ease: [
                0.22,
                1,
                0.36,
                1
            ]
        },
        className: "flex items-center gap-3 rounded-xl border border-sky-500/20 bg-sky-500/[0.06] p-3",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Avatar"], {
                className: "h-11 w-11",
                children: [
                    driver?.avatar && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AvatarImage"], {
                        src: driver.avatar,
                        alt: driver.name
                    }, void 0, false, {
                        fileName: "[project]/src/components/panels/TrainSheet.tsx",
                        lineNumber: 364,
                        columnNumber: 28
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AvatarFallback"], {
                        children: driver ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["initials"])(driver.name) : '··'
                    }, void 0, false, {
                        fileName: "[project]/src/components/panels/TrainSheet.tsx",
                        lineNumber: 365,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/panels/TrainSheet.tsx",
                lineNumber: 363,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "min-w-0 flex-1",
                children: [
                    driver ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "truncate text-sm font-medium",
                        children: driver.name
                    }, void 0, false, {
                        fileName: "[project]/src/components/panels/TrainSheet.tsx",
                        lineNumber: 370,
                        columnNumber: 11
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Skeleton"], {
                        className: "h-4 w-28"
                    }, void 0, false, {
                        fileName: "[project]/src/components/panels/TrainSheet.tsx",
                        lineNumber: 372,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "truncate font-mono text-[10.5px] text-muted-foreground",
                        children: train.driverSteamId
                    }, void 0, false, {
                        fileName: "[project]/src/components/panels/TrainSheet.tsx",
                        lineNumber: 374,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/panels/TrainSheet.tsx",
                lineNumber: 368,
                columnNumber: 7
            }, this),
            driver?.profileUrl && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                asChild: true,
                size: "sm",
                variant: "ghost",
                className: "h-7 gap-1 px-2 text-xs",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                    href: driver.profileUrl,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    children: [
                        t.common.steamProfile,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$external$2d$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ExternalLink$3e$__["ExternalLink"], {
                            className: "h-3 w-3"
                        }, void 0, false, {
                            fileName: "[project]/src/components/panels/TrainSheet.tsx",
                            lineNumber: 383,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/panels/TrainSheet.tsx",
                    lineNumber: 381,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/panels/TrainSheet.tsx",
                lineNumber: 380,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/panels/TrainSheet.tsx",
        lineNumber: 357,
        columnNumber: 5
    }, this);
}
function RouteStrip({ train }) {
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2f$index$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["useT"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex items-center gap-2 rounded-xl border border-border bg-secondary/40 px-3.5 py-3",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "min-w-0 flex-1",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-[10px] uppercase tracking-wider text-muted-foreground",
                        children: t.train.from
                    }, void 0, false, {
                        fileName: "[project]/src/components/panels/TrainSheet.tsx",
                        lineNumber: 398,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "truncate text-sm font-medium",
                        children: train.startStation
                    }, void 0, false, {
                        fileName: "[project]/src/components/panels/TrainSheet.tsx",
                        lineNumber: 399,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/panels/TrainSheet.tsx",
                lineNumber: 397,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                className: "h-4 w-4 shrink-0 text-muted-foreground"
            }, void 0, false, {
                fileName: "[project]/src/components/panels/TrainSheet.tsx",
                lineNumber: 401,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "min-w-0 flex-1 text-right",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-[10px] uppercase tracking-wider text-muted-foreground",
                        children: t.train.to
                    }, void 0, false, {
                        fileName: "[project]/src/components/panels/TrainSheet.tsx",
                        lineNumber: 403,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "truncate text-sm font-medium",
                        children: train.endStation
                    }, void 0, false, {
                        fileName: "[project]/src/components/panels/TrainSheet.tsx",
                        lineNumber: 404,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/panels/TrainSheet.tsx",
                lineNumber: 402,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/panels/TrainSheet.tsx",
        lineNumber: 396,
        columnNumber: 5
    }, this);
}
function NextSignalCard({ train }) {
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2f$index$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["useT"])();
    const signal = train.nextSignal;
    if (!signal) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "rounded-xl border border-border bg-secondary/40 p-3.5 text-xs text-muted-foreground",
            children: t.train.noSignal
        }, void 0, false, {
            fileName: "[project]/src/components/panels/TrainSheet.tsx",
            lineNumber: 418,
            columnNumber: 7
        }, this);
    }
    const text = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$signals$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["aspectText"])(signal.aspect, t);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "flex flex-col gap-2",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SectionLabel, {
                icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"], {
                    className: "h-3.5 w-3.5"
                }, void 0, false, {
                    fileName: "[project]/src/components/panels/TrainSheet.tsx",
                    lineNumber: 428,
                    columnNumber: 27
                }, this),
                children: t.train.nextSignal
            }, void 0, false, {
                fileName: "[project]/src/components/panels/TrainSheet.tsx",
                lineNumber: 428,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-4 rounded-xl border border-border bg-secondary/40 p-3.5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$signals$2f$Semaphore$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Semaphore"], {
                        aspect: signal.aspect,
                        size: "lg"
                    }, void 0, false, {
                        fileName: "[project]/src/components/panels/TrainSheet.tsx",
                        lineNumber: 437,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "min-w-0 flex-1 space-y-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm font-semibold",
                                        style: {
                                            color: text.color
                                        },
                                        children: text.label
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                        lineNumber: 441,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-[11px] leading-snug text-muted-foreground",
                                        children: text.description
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                        lineNumber: 444,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                lineNumber: 440,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
                                className: "grid grid-cols-2 gap-x-3 gap-y-1 text-[11px]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                        className: "text-muted-foreground",
                                        children: t.train.indicated
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                        lineNumber: 448,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                        className: "tabular text-right font-medium",
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$signals$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatIndicatedSpeed"])(signal.rawSpeed, t)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                        lineNumber: 449,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                        className: "text-muted-foreground",
                                        children: t.train.distance
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                        lineNumber: 452,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                        className: "tabular text-right font-medium",
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatDistance"])(signal.distance)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                        lineNumber: 453,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                lineNumber: 447,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "truncate font-mono text-[10px] text-muted-foreground/70",
                                children: signal.label
                            }, void 0, false, {
                                fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                lineNumber: 456,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/panels/TrainSheet.tsx",
                        lineNumber: 439,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/panels/TrainSheet.tsx",
                lineNumber: 430,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/panels/TrainSheet.tsx",
        lineNumber: 427,
        columnNumber: 5
    }, this);
}
/* -------------------------------------------------------------------------- */ /** Real specs for the lead unit, from the vendored railcar table. */ function LeadSpecCard({ spec }) {
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2f$index$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["useT"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-col gap-2 rounded-xl border border-border bg-secondary/40 p-3.5",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-2 gap-x-3 gap-y-1.5 text-[11px]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "flex items-center gap-1.5 text-muted-foreground",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$factory$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Factory$3e$__["Factory"], {
                                className: "h-3 w-3"
                            }, void 0, false, {
                                fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                lineNumber: 473,
                                columnNumber: 11
                            }, this),
                            t.train.producer
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/panels/TrainSheet.tsx",
                        lineNumber: 472,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-right font-medium",
                        children: spec.producer
                    }, void 0, false, {
                        fileName: "[project]/src/components/panels/TrainSheet.tsx",
                        lineNumber: 476,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "flex items-center gap-1.5 text-muted-foreground",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Calendar$3e$__["Calendar"], {
                                className: "h-3 w-3"
                            }, void 0, false, {
                                fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                lineNumber: 479,
                                columnNumber: 11
                            }, this),
                            t.train.years
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/panels/TrainSheet.tsx",
                        lineNumber: 478,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-right font-medium",
                        children: spec.yearsOfProduction
                    }, void 0, false, {
                        fileName: "[project]/src/components/panels/TrainSheet.tsx",
                        lineNumber: 482,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "flex items-center gap-1.5 text-muted-foreground",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$gauge$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Gauge$3e$__["Gauge"], {
                                className: "h-3 w-3"
                            }, void 0, false, {
                                fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                lineNumber: 485,
                                columnNumber: 11
                            }, this),
                            t.train.maxSpeed
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/panels/TrainSheet.tsx",
                        lineNumber: 484,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "tabular text-right font-medium",
                        children: [
                            spec.maxSpeed,
                            " km/h"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/panels/TrainSheet.tsx",
                        lineNumber: 488,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "flex items-center gap-1.5 text-muted-foreground",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$weight$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Weight$3e$__["Weight"], {
                                className: "h-3 w-3"
                            }, void 0, false, {
                                fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                lineNumber: 491,
                                columnNumber: 11
                            }, this),
                            t.train.tareWeight
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/panels/TrainSheet.tsx",
                        lineNumber: 490,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "tabular text-right font-medium",
                        children: [
                            spec.weight,
                            " t"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/panels/TrainSheet.tsx",
                        lineNumber: 494,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/panels/TrainSheet.tsx",
                lineNumber: 471,
                columnNumber: 7
            }, this),
            spec.requiredDlcId && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$railcarSpecs$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["steamDlcUrl"])(spec.requiredDlcId),
                target: "_blank",
                rel: "noopener noreferrer",
                className: "flex items-center gap-1.5 rounded-md bg-foreground/[0.05] px-2 py-1 text-[10px] text-muted-foreground transition-colors hover:text-foreground",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__["Lock"], {
                        className: "h-3 w-3"
                    }, void 0, false, {
                        fileName: "[project]/src/components/panels/TrainSheet.tsx",
                        lineNumber: 504,
                        columnNumber: 11
                    }, this),
                    t.train.requiresDlc
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/panels/TrainSheet.tsx",
                lineNumber: 498,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/panels/TrainSheet.tsx",
        lineNumber: 470,
        columnNumber: 5
    }, this);
}
/* -------------------------------------------------------------------------- */ function TimetableSection({ loading, timetable, currentIndex, delayHistory }) {
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2f$index$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["useT"])();
    // Every point on the route, not just commercial stops — pass-throughs and
    // technical stops get their own small tag below rather than being dropped,
    // since a full run can genuinely include a lot of them.
    const stops = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>timetable?.stops ?? [], [
        timetable
    ]);
    if (loading) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: "flex flex-col gap-2",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SectionLabel, {
                    icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
                        className: "h-3.5 w-3.5"
                    }, void 0, false, {
                        fileName: "[project]/src/components/panels/TrainSheet.tsx",
                        lineNumber: 535,
                        columnNumber: 29
                    }, this),
                    children: t.train.timetable
                }, void 0, false, {
                    fileName: "[project]/src/components/panels/TrainSheet.tsx",
                    lineNumber: 535,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-col gap-2",
                    children: [
                        0,
                        1,
                        2,
                        3
                    ].map((i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Skeleton"], {
                            className: "h-9 w-full"
                        }, i, false, {
                            fileName: "[project]/src/components/panels/TrainSheet.tsx",
                            lineNumber: 538,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/src/components/panels/TrainSheet.tsx",
                    lineNumber: 536,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/panels/TrainSheet.tsx",
            lineNumber: 534,
            columnNumber: 7
        }, this);
    }
    if (!timetable || stops.length === 0) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: "flex flex-col gap-2",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SectionLabel, {
                    icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
                        className: "h-3.5 w-3.5"
                    }, void 0, false, {
                        fileName: "[project]/src/components/panels/TrainSheet.tsx",
                        lineNumber: 548,
                        columnNumber: 29
                    }, this),
                    children: t.train.timetable
                }, void 0, false, {
                    fileName: "[project]/src/components/panels/TrainSheet.tsx",
                    lineNumber: 548,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-xs text-muted-foreground",
                    children: t.train.noTimetable
                }, void 0, false, {
                    fileName: "[project]/src/components/panels/TrainSheet.tsx",
                    lineNumber: 549,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/panels/TrainSheet.tsx",
            lineNumber: 547,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "flex flex-col gap-2.5",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SectionLabel, {
                icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
                    className: "h-3.5 w-3.5"
                }, void 0, false, {
                    fileName: "[project]/src/components/panels/TrainSheet.tsx",
                    lineNumber: 556,
                    columnNumber: 27
                }, this),
                children: [
                    t.train.timetable,
                    " · ",
                    timetable.locoType
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/panels/TrainSheet.tsx",
                lineNumber: 556,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex gap-3 text-[11px] text-muted-foreground",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            Math.round(timetable.length),
                            " m"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/panels/TrainSheet.tsx",
                        lineNumber: 561,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: "·"
                    }, void 0, false, {
                        fileName: "[project]/src/components/panels/TrainSheet.tsx",
                        lineNumber: 562,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            Math.round(timetable.weight),
                            " t"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/panels/TrainSheet.tsx",
                        lineNumber: 563,
                        columnNumber: 9
                    }, this),
                    timetable.continuesAs && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "·"
                            }, void 0, false, {
                                fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                lineNumber: 566,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    t.common.continuesAs,
                                    " ",
                                    timetable.continuesAs
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                lineNumber: 567,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/panels/TrainSheet.tsx",
                lineNumber: 560,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                className: "relative flex flex-col",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "absolute bottom-2 left-[5px] top-2 w-px bg-border",
                        "aria-hidden": true
                    }, void 0, false, {
                        fileName: "[project]/src/components/panels/TrainSheet.tsx",
                        lineNumber: 575,
                        columnNumber: 9
                    }, this),
                    stops.map((stop, index)=>{
                        const passed = stop.index < currentIndex;
                        const current = stop.index === currentIndex;
                        const stopDelay = passed || current ? delayHistory.get(stop.index) : undefined;
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].li, {
                            initial: {
                                opacity: 0,
                                x: -6
                            },
                            animate: {
                                opacity: 1,
                                x: 0
                            },
                            transition: {
                                delay: Math.min(index * 0.02, 0.3),
                                duration: 0.22,
                                ease: [
                                    0.22,
                                    1,
                                    0.36,
                                    1
                                ]
                            },
                            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('relative flex items-center gap-3 py-1.5 pl-5', passed && 'opacity-45'),
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "absolute left-0 grid h-[11px] w-[11px] place-items-center",
                                    children: [
                                        current && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "absolute h-[11px] w-[11px] animate-ping rounded-full bg-sky-400/60"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                            lineNumber: 599,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('relative h-[11px] w-[11px] rounded-full border-2 transition-colors', current ? 'border-sky-400 bg-sky-400 shadow-[0_0_10px_theme(colors.sky.400)]' : passed ? 'border-border bg-border' : 'border-border bg-background')
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                            lineNumber: 601,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                    lineNumber: 597,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "min-w-0 flex-1",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex min-w-0 items-center gap-1.5",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('min-w-0 truncate text-[12.5px]', current ? 'font-semibold text-foreground' : 'font-medium'),
                                                    children: stop.displayName
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                                    lineNumber: 615,
                                                    columnNumber: 19
                                                }, this),
                                                stop.stopType !== 'CommercialStop' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "shrink-0 rounded bg-foreground/[0.06] px-1 py-0.5 text-[8.5px] font-medium uppercase tracking-wide text-muted-foreground",
                                                    children: stop.stopType === 'NoStopOver' ? t.train.passThrough : t.train.technicalStop
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                                    lineNumber: 624,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                            lineNumber: 614,
                                            columnNumber: 17
                                        }, this),
                                        (stop.platform || stop.track) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-[10px] text-muted-foreground",
                                            children: [
                                                stop.platform && `${t.common.platform} ${stop.platform}`,
                                                stop.platform && stop.track && ' · ',
                                                stop.track && `${t.common.track} ${stop.track}`
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                            lineNumber: 630,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                    lineNumber: 613,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "tabular shrink-0 text-right text-[11px]",
                                    children: [
                                        stop.arrival && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-muted-foreground",
                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatTime"])(stop.arrival)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                            lineNumber: 640,
                                            columnNumber: 19
                                        }, this),
                                        stop.departure && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "font-medium",
                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatTime"])(stop.departure)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                            lineNumber: 642,
                                            columnNumber: 36
                                        }, this),
                                        stopDelay && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('font-medium', stopDelay.status === 'major' ? 'text-red-400' : stopDelay.status === 'minor' ? 'text-amber-400' : stopDelay.status === 'early' ? 'text-sky-400' : 'text-emerald-400'),
                                            children: stopDelay.status === 'on-time' ? t.train.onTime : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatDelay"])(stopDelay.minutes)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                            lineNumber: 644,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                    lineNumber: 638,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, `${stop.pointId}-${stop.index}`, true, {
                            fileName: "[project]/src/components/panels/TrainSheet.tsx",
                            lineNumber: 583,
                            columnNumber: 13
                        }, this);
                    })
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/panels/TrainSheet.tsx",
                lineNumber: 574,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/panels/TrainSheet.tsx",
        lineNumber: 555,
        columnNumber: 5
    }, this);
}
/* -------------------------------------------------------------------------- */ /** Cargo type is encoded in the asset name after `@`, e.g. `…@Coal`. */ function cargoLabel(kind, t) {
    const map = {
        coal: t.cargo.coal,
        ballast: t.cargo.ballast,
        sand: t.cargo.sand,
        wood: t.cargo.wood,
        petrol: t.cargo.petrol,
        ethanol: t.cargo.ethanol,
        gas: t.cargo.gas,
        containers: t.cargo.containers,
        other: t.cargo.other
    };
    return map[kind];
}
function SectionLabel({ icon, children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
        className: "flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-wider text-muted-foreground",
        children: [
            icon,
            children
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/panels/TrainSheet.tsx",
        lineNumber: 688,
        columnNumber: 5
    }, this);
}
function Metric({ icon, label, value, unit, emphasis }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "rounded-xl border border-border bg-secondary/40 px-3.5 py-3",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-muted-foreground",
                children: [
                    icon,
                    label
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/panels/TrainSheet.tsx",
                lineNumber: 710,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mt-1 flex items-baseline gap-1",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('tabular relative inline-block font-semibold', emphasis ? 'text-2xl' : 'text-lg'),
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                            mode: "popLayout",
                            initial: false,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].span, {
                                initial: {
                                    opacity: 0,
                                    y: -4
                                },
                                animate: {
                                    opacity: 1,
                                    y: 0
                                },
                                exit: {
                                    opacity: 0,
                                    y: 4
                                },
                                transition: {
                                    duration: 0.18,
                                    ease: [
                                        0.22,
                                        1,
                                        0.36,
                                        1
                                    ]
                                },
                                className: "inline-block",
                                children: value
                            }, value, false, {
                                fileName: "[project]/src/components/panels/TrainSheet.tsx",
                                lineNumber: 725,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/panels/TrainSheet.tsx",
                            lineNumber: 724,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/panels/TrainSheet.tsx",
                        lineNumber: 718,
                        columnNumber: 9
                    }, this),
                    unit && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-[11px] text-muted-foreground",
                        children: unit
                    }, void 0, false, {
                        fileName: "[project]/src/components/panels/TrainSheet.tsx",
                        lineNumber: 737,
                        columnNumber: 18
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/panels/TrainSheet.tsx",
                lineNumber: 714,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/panels/TrainSheet.tsx",
        lineNumber: 709,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/components/panels/StationSheet.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "StationSheet",
    ()=>StationSheet
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUp$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up.js [app-ssr] (ecmascript) <export default as ArrowUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bot$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Bot$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/bot.js [app-ssr] (ecmascript) <export default as Bot>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/check.js [app-ssr] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-left.js [app-ssr] (ecmascript) <export default as ChevronLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-right.js [app-ssr] (ecmascript) <export default as ChevronRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$copy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Copy$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/copy.js [app-ssr] (ecmascript) <export default as Copy>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$crosshair$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Crosshair$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/crosshair.js [app-ssr] (ecmascript) <export default as Crosshair>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$external$2d$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ExternalLink$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/external-link.js [app-ssr] (ecmascript) <export default as ExternalLink>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$gauge$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Gauge$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/gauge.js [app-ssr] (ecmascript) <export default as Gauge>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/map-pin.js [app-ssr] (ecmascript) <export default as MapPin>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$signal$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Signal$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/signal.js [app-ssr] (ecmascript) <export default as Signal>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/user.js [app-ssr] (ecmascript) <export default as User>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$panel$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/panel.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/primitives.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/button.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$vehicles$2f$VehicleArt$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/vehicles/VehicleArt.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$vehicles$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/simrail/vehicles.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2f$index$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/lib/i18n/index.tsx [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
;
;
;
;
;
function StationSheet({ station, dispatcher, nearbyTrains, onClose, onFocus, onSelectTrain }) {
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2f$index$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["useT"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$panel$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SidePanel"], {
        open: Boolean(station),
        onClose: onClose,
        label: station?.name ?? 'Station',
        children: station && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(StationSheetContent, {
            station: station,
            dispatcher: dispatcher,
            nearbyTrains: nearbyTrains,
            onFocus: onFocus,
            onSelectTrain: onSelectTrain,
            t: t
        }, station.id, false, {
            fileName: "[project]/src/components/panels/StationSheet.tsx",
            lineNumber: 64,
            columnNumber: 9
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/panels/StationSheet.tsx",
        lineNumber: 62,
        columnNumber: 5
    }, this);
}
/**
 * Split out so `key={station.id}` above remounts it per station — the image
 * gallery's `activeIndex` and the entrance animations should reset when you
 * jump straight from one station to another, not carry over.
 */ function StationSheetContent({ station, dispatcher, nearbyTrains, onFocus, onSelectTrain, t }) {
    const gallery = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>[
            station.images.main,
            ...station.images.additional
        ].filter((url)=>Boolean(url)), [
        station.images.main,
        station.images.additional
    ]);
    const [activeImage, setActiveImage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [copied, setCopied] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const copyCoordinates = ()=>{
        const text = `${station.position.lat.toFixed(5)}, ${station.position.lng.toFixed(5)}`;
        void navigator.clipboard.writeText(text);
        setCopied(true);
        window.setTimeout(()=>setCopied(false), 1500);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            gallery.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative z-0 h-44 shrink-0 overflow-hidden",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                        mode: "wait",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].img, {
                            src: gallery[activeImage],
                            alt: station.name,
                            className: "h-full w-full object-cover",
                            loading: "lazy",
                            initial: {
                                opacity: 0,
                                scale: 1.04
                            },
                            animate: {
                                opacity: 1,
                                scale: 1
                            },
                            exit: {
                                opacity: 0
                            },
                            transition: {
                                duration: 0.35,
                                ease: [
                                    0.22,
                                    1,
                                    0.36,
                                    1
                                ]
                            }
                        }, gallery[activeImage], false, {
                            fileName: "[project]/src/components/panels/StationSheet.tsx",
                            lineNumber: 118,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/panels/StationSheet.tsx",
                        lineNumber: 116,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute inset-0 bg-gradient-to-t from-card from-40% via-card/85 via-60% to-transparent"
                    }, void 0, false, {
                        fileName: "[project]/src/components/panels/StationSheet.tsx",
                        lineNumber: 134,
                        columnNumber: 11
                    }, this),
                    gallery.length > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>setActiveImage((i)=>(i - 1 + gallery.length) % gallery.length),
                                "aria-label": t.station.prevPhoto,
                                className: "absolute left-2 top-1/2 z-10 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full bg-black/40 text-white/90 backdrop-blur transition-colors hover:bg-black/60",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__["ChevronLeft"], {
                                    className: "h-4 w-4"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/panels/StationSheet.tsx",
                                    lineNumber: 144,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/panels/StationSheet.tsx",
                                lineNumber: 138,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>setActiveImage((i)=>(i + 1) % gallery.length),
                                "aria-label": t.station.nextPhoto,
                                className: "absolute right-2 top-1/2 z-10 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full bg-black/40 text-white/90 backdrop-blur transition-colors hover:bg-black/60",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                    className: "h-4 w-4"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/panels/StationSheet.tsx",
                                    lineNumber: 152,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/panels/StationSheet.tsx",
                                lineNumber: 146,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute right-2 top-2 z-10 rounded-full bg-black/40 px-2 py-0.5 text-[10px] font-medium text-white/90 backdrop-blur",
                                children: [
                                    activeImage + 1,
                                    "/",
                                    gallery.length
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/panels/StationSheet.tsx",
                                lineNumber: 155,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute bottom-11 left-0 right-0 z-10 flex items-center justify-center gap-1.5",
                                children: gallery.map((url, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>setActiveImage(index),
                                        "aria-label": `${t.station.photo} ${index + 1}`,
                                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('h-1.5 rounded-full transition-all', index === activeImage ? 'w-4 bg-white' : 'w-1.5 bg-white/50 hover:bg-white/75')
                                    }, url, false, {
                                        fileName: "[project]/src/components/panels/StationSheet.tsx",
                                        lineNumber: 161,
                                        columnNumber: 19
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/panels/StationSheet.tsx",
                                lineNumber: 159,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/panels/StationSheet.tsx",
                lineNumber: 115,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$panel$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PanelHeader"], {
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('relative z-10 shrink-0 border-b border-border px-5 pb-4', gallery.length > 0 ? '-mt-11 pt-0' : 'pt-5'),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-start gap-3 pr-8",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Tooltip"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TooltipTrigger"], {
                                        asChild: true,
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('grid h-11 w-11 shrink-0 place-items-center rounded-xl border', station.isPlayerDispatched ? 'border-amber-500/25 bg-amber-500/10 text-amber-500' : 'border-border bg-secondary text-muted-foreground'),
                                            children: station.isPlayerDispatched ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__["User"], {
                                                className: "h-5 w-5"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/panels/StationSheet.tsx",
                                                lineNumber: 196,
                                                columnNumber: 19
                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bot$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Bot$3e$__["Bot"], {
                                                className: "h-5 w-5"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/panels/StationSheet.tsx",
                                                lineNumber: 198,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/panels/StationSheet.tsx",
                                            lineNumber: 187,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/panels/StationSheet.tsx",
                                        lineNumber: 186,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TooltipContent"], {
                                        children: station.isPlayerDispatched ? t.station.playerDispatcherTip : t.station.aiDispatcherTip
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/panels/StationSheet.tsx",
                                        lineNumber: 202,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/panels/StationSheet.tsx",
                                lineNumber: 185,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "min-w-0 flex-1",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$panel$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PanelTitle"], {
                                        className: "truncate text-xl",
                                        children: station.name
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/panels/StationSheet.tsx",
                                        lineNumber: 208,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Tooltip"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TooltipTrigger"], {
                                                asChild: true,
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$panel$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PanelDescription"], {
                                                    className: "w-fit cursor-default font-mono",
                                                    children: station.prefix
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/panels/StationSheet.tsx",
                                                    lineNumber: 211,
                                                    columnNumber: 17
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/panels/StationSheet.tsx",
                                                lineNumber: 210,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TooltipContent"], {
                                                children: t.station.prefixTip
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/panels/StationSheet.tsx",
                                                lineNumber: 215,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/panels/StationSheet.tsx",
                                        lineNumber: 209,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/panels/StationSheet.tsx",
                                lineNumber: 207,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/panels/StationSheet.tsx",
                        lineNumber: 184,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-2 pt-1",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Badge"], {
                                variant: station.isPlayerDispatched ? 'warning' : 'secondary',
                                children: station.isPlayerDispatched ? t.station.playerDispatcher : t.station.aiDispatcher
                            }, void 0, false, {
                                fileName: "[project]/src/components/panels/StationSheet.tsx",
                                lineNumber: 221,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(DifficultyBadge, {
                                level: station.difficulty,
                                label: t.station.difficulty,
                                tip: t.station.difficultyTip
                            }, void 0, false, {
                                fileName: "[project]/src/components/panels/StationSheet.tsx",
                                lineNumber: 224,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                size: "sm",
                                variant: "ghost",
                                className: "ml-auto h-7 gap-1.5 px-2 text-xs",
                                onClick: ()=>onFocus(station),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$crosshair$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Crosshair$3e$__["Crosshair"], {
                                        className: "h-3.5 w-3.5"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/panels/StationSheet.tsx",
                                        lineNumber: 231,
                                        columnNumber: 13
                                    }, this),
                                    t.train.centre
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/panels/StationSheet.tsx",
                                lineNumber: 225,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/panels/StationSheet.tsx",
                        lineNumber: 220,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/panels/StationSheet.tsx",
                lineNumber: 178,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ScrollArea"], {
                className: "flex-1",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-col gap-5 px-5 py-5",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                            initial: {
                                opacity: 0,
                                y: 6
                            },
                            animate: {
                                opacity: 1,
                                y: 0
                            },
                            transition: {
                                duration: 0.25,
                                delay: 0.02,
                                ease: [
                                    0.22,
                                    1,
                                    0.36,
                                    1
                                ]
                            },
                            children: station.isPlayerDispatched && station.dispatcherSteamId ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-3 rounded-xl border border-amber-500/20 bg-amber-500/[0.06] p-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Avatar"], {
                                        className: "h-11 w-11",
                                        children: [
                                            dispatcher?.avatar && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AvatarImage"], {
                                                src: dispatcher.avatar,
                                                alt: dispatcher.name
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/panels/StationSheet.tsx",
                                                lineNumber: 248,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AvatarFallback"], {
                                                children: dispatcher ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["initials"])(dispatcher.name) : '··'
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/panels/StationSheet.tsx",
                                                lineNumber: 250,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/panels/StationSheet.tsx",
                                        lineNumber: 246,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "min-w-0 flex-1",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-[10px] uppercase tracking-wider text-muted-foreground",
                                                children: t.station.onDuty
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/panels/StationSheet.tsx",
                                                lineNumber: 254,
                                                columnNumber: 19
                                            }, this),
                                            dispatcher ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "truncate text-sm font-medium",
                                                children: dispatcher.name
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/panels/StationSheet.tsx",
                                                lineNumber: 258,
                                                columnNumber: 21
                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Skeleton"], {
                                                className: "mt-0.5 h-4 w-28"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/panels/StationSheet.tsx",
                                                lineNumber: 260,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/panels/StationSheet.tsx",
                                        lineNumber: 253,
                                        columnNumber: 17
                                    }, this),
                                    dispatcher?.profileUrl && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                        asChild: true,
                                        size: "sm",
                                        variant: "ghost",
                                        className: "h-7 gap-1 px-2 text-xs",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                            href: dispatcher.profileUrl,
                                            target: "_blank",
                                            rel: "noopener noreferrer",
                                            children: [
                                                t.common.steamProfile,
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$external$2d$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ExternalLink$3e$__["ExternalLink"], {
                                                    className: "h-3 w-3"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/panels/StationSheet.tsx",
                                                    lineNumber: 268,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/panels/StationSheet.tsx",
                                            lineNumber: 266,
                                            columnNumber: 21
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/panels/StationSheet.tsx",
                                        lineNumber: 265,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/panels/StationSheet.tsx",
                                lineNumber: 245,
                                columnNumber: 15
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-3 rounded-xl border border-border bg-secondary/40 p-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "grid h-10 w-10 place-items-center rounded-full bg-secondary text-muted-foreground",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bot$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Bot$3e$__["Bot"], {
                                            className: "h-5 w-5"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/panels/StationSheet.tsx",
                                            lineNumber: 276,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/panels/StationSheet.tsx",
                                        lineNumber: 275,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-sm font-medium",
                                                children: t.station.aiBox
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/panels/StationSheet.tsx",
                                                lineNumber: 279,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-xs text-muted-foreground",
                                                children: t.station.aiBoxDesc
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/panels/StationSheet.tsx",
                                                lineNumber: 280,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/panels/StationSheet.tsx",
                                        lineNumber: 278,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/panels/StationSheet.tsx",
                                lineNumber: 274,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/panels/StationSheet.tsx",
                            lineNumber: 239,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                            initial: {
                                opacity: 0,
                                y: 6
                            },
                            animate: {
                                opacity: 1,
                                y: 0
                            },
                            transition: {
                                duration: 0.25,
                                delay: 0.06,
                                ease: [
                                    0.22,
                                    1,
                                    0.36,
                                    1
                                ]
                            },
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Tooltip"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TooltipTrigger"], {
                                        asChild: true,
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            onClick: copyCoordinates,
                                            className: "flex w-full items-center gap-2.5 rounded-xl border border-border bg-secondary/40 px-3.5 py-2.5 text-left transition-colors hover:bg-secondary",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"], {
                                                    className: "h-3.5 w-3.5 shrink-0 text-muted-foreground"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/panels/StationSheet.tsx",
                                                    lineNumber: 298,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "tabular min-w-0 flex-1 truncate font-mono text-[11px] text-muted-foreground",
                                                    children: [
                                                        station.position.lat.toFixed(5),
                                                        ", ",
                                                        station.position.lng.toFixed(5)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/panels/StationSheet.tsx",
                                                    lineNumber: 299,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                                                    mode: "wait",
                                                    initial: false,
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].span, {
                                                        initial: {
                                                            opacity: 0,
                                                            scale: 0.8
                                                        },
                                                        animate: {
                                                            opacity: 1,
                                                            scale: 1
                                                        },
                                                        exit: {
                                                            opacity: 0,
                                                            scale: 0.8
                                                        },
                                                        transition: {
                                                            duration: 0.15
                                                        },
                                                        className: "shrink-0 text-muted-foreground",
                                                        children: copied ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                                            className: "h-3.5 w-3.5 text-emerald-500"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/panels/StationSheet.tsx",
                                                            lineNumber: 312,
                                                            columnNumber: 25
                                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$copy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Copy$3e$__["Copy"], {
                                                            className: "h-3.5 w-3.5"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/panels/StationSheet.tsx",
                                                            lineNumber: 314,
                                                            columnNumber: 25
                                                        }, this)
                                                    }, copied ? 'copied' : 'copy', false, {
                                                        fileName: "[project]/src/components/panels/StationSheet.tsx",
                                                        lineNumber: 303,
                                                        columnNumber: 21
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/panels/StationSheet.tsx",
                                                    lineNumber: 302,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/panels/StationSheet.tsx",
                                            lineNumber: 293,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/panels/StationSheet.tsx",
                                        lineNumber: 292,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TooltipContent"], {
                                        children: copied ? t.station.copied : t.station.copyCoords
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/panels/StationSheet.tsx",
                                        lineNumber: 320,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/panels/StationSheet.tsx",
                                lineNumber: 291,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/panels/StationSheet.tsx",
                            lineNumber: 286,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Separator"], {}, void 0, false, {
                            fileName: "[project]/src/components/panels/StationSheet.tsx",
                            lineNumber: 324,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].section, {
                            initial: {
                                opacity: 0,
                                y: 6
                            },
                            animate: {
                                opacity: 1,
                                y: 0
                            },
                            transition: {
                                duration: 0.25,
                                delay: 0.1,
                                ease: [
                                    0.22,
                                    1,
                                    0.36,
                                    1
                                ]
                            },
                            className: "flex flex-col gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-wider text-muted-foreground",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$signal$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Signal$3e$__["Signal"], {
                                            className: "h-3.5 w-3.5"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/panels/StationSheet.tsx",
                                            lineNumber: 333,
                                            columnNumber: 15
                                        }, this),
                                        t.station.nearby,
                                        " (",
                                        nearbyTrains.length,
                                        ")",
                                        nearbyTrains.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "ml-auto h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/panels/StationSheet.tsx",
                                            lineNumber: 336,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/panels/StationSheet.tsx",
                                    lineNumber: 332,
                                    columnNumber: 13
                                }, this),
                                nearbyTrains.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-xs text-muted-foreground",
                                    children: t.station.noNearby
                                }, void 0, false, {
                                    fileName: "[project]/src/components/panels/StationSheet.tsx",
                                    lineNumber: 341,
                                    columnNumber: 15
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                    className: "flex flex-col gap-1.5 font-mono",
                                    children: nearbyTrains.map((train, index)=>{
                                        const moving = train.velocity > 1;
                                        const lead = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$vehicles$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["leadVehicle"])(train.vehicles);
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].li, {
                                            initial: {
                                                opacity: 0,
                                                x: -8
                                            },
                                            animate: {
                                                opacity: 1,
                                                x: 0
                                            },
                                            transition: {
                                                delay: Math.min(index * 0.03, 0.3),
                                                duration: 0.25,
                                                ease: [
                                                    0.22,
                                                    1,
                                                    0.36,
                                                    1
                                                ]
                                            },
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].button, {
                                                type: "button",
                                                whileTap: {
                                                    scale: 0.98
                                                },
                                                onClick: ()=>onSelectTrain(train),
                                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('flex w-full items-center gap-2.5 rounded-lg border px-3 py-2 text-left transition-colors', train.isPlayer ? 'border-sky-500/20 bg-sky-500/[0.05] hover:border-sky-500/40 hover:bg-sky-500/[0.09]' : 'border-border bg-secondary/40 hover:bg-secondary'),
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('h-1.5 w-1.5 shrink-0 rounded-full', train.isPlayer ? 'bg-sky-400' : 'bg-zinc-500', moving && 'animate-pulse'),
                                                        style: train.isPlayer ? {
                                                            boxShadow: '0 0 6px rgb(56 189 248 / 0.7)'
                                                        } : undefined
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/panels/StationSheet.tsx",
                                                        lineNumber: 369,
                                                        columnNumber: 25
                                                    }, this),
                                                    train.isPlayer ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__["User"], {
                                                        className: "h-3 w-3 shrink-0 text-sky-400"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/panels/StationSheet.tsx",
                                                        lineNumber: 382,
                                                        columnNumber: 27
                                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bot$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Bot$3e$__["Bot"], {
                                                        className: "h-3 w-3 shrink-0 text-muted-foreground"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/panels/StationSheet.tsx",
                                                        lineNumber: 384,
                                                        columnNumber: 27
                                                    }, this),
                                                    lead && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "h-6 w-9 shrink-0 overflow-hidden rounded-md bg-black/30",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$vehicles$2f$VehicleArt$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["VehicleArt"], {
                                                            vehicle: lead,
                                                            className: "h-full w-full object-cover"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/panels/StationSheet.tsx",
                                                            lineNumber: 388,
                                                            columnNumber: 29
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/panels/StationSheet.tsx",
                                                        lineNumber: 387,
                                                        columnNumber: 27
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "tabular shrink-0 text-xs font-semibold",
                                                        children: train.number
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/panels/StationSheet.tsx",
                                                        lineNumber: 391,
                                                        columnNumber: 25
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "min-w-0 flex-1 truncate text-[11px] text-muted-foreground",
                                                        children: [
                                                            train.startStation,
                                                            " → ",
                                                            train.endStation
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/panels/StationSheet.tsx",
                                                        lineNumber: 394,
                                                        columnNumber: 25
                                                    }, this),
                                                    train.bearing !== null && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUp$3e$__["ArrowUp"], {
                                                        className: "h-3 w-3 shrink-0 text-muted-foreground",
                                                        style: {
                                                            transform: `rotate(${train.bearing}deg)`
                                                        }
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/panels/StationSheet.tsx",
                                                        lineNumber: 398,
                                                        columnNumber: 27
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "tabular w-11 shrink-0 text-right text-[11px] text-muted-foreground",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                                                                mode: "popLayout",
                                                                initial: false,
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].span, {
                                                                    initial: {
                                                                        opacity: 0,
                                                                        y: -4
                                                                    },
                                                                    animate: {
                                                                        opacity: 1,
                                                                        y: 0
                                                                    },
                                                                    exit: {
                                                                        opacity: 0,
                                                                        y: 4
                                                                    },
                                                                    transition: {
                                                                        duration: 0.18
                                                                    },
                                                                    className: "inline-block",
                                                                    children: train.velocity
                                                                }, train.velocity, false, {
                                                                    fileName: "[project]/src/components/panels/StationSheet.tsx",
                                                                    lineNumber: 405,
                                                                    columnNumber: 29
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/panels/StationSheet.tsx",
                                                                lineNumber: 404,
                                                                columnNumber: 27
                                                            }, this),
                                                            ' ',
                                                            "km/h"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/panels/StationSheet.tsx",
                                                        lineNumber: 403,
                                                        columnNumber: 25
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/panels/StationSheet.tsx",
                                                lineNumber: 358,
                                                columnNumber: 23
                                            }, this)
                                        }, train.id, false, {
                                            fileName: "[project]/src/components/panels/StationSheet.tsx",
                                            lineNumber: 348,
                                            columnNumber: 21
                                        }, this);
                                    })
                                }, void 0, false, {
                                    fileName: "[project]/src/components/panels/StationSheet.tsx",
                                    lineNumber: 343,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/panels/StationSheet.tsx",
                            lineNumber: 326,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/panels/StationSheet.tsx",
                    lineNumber: 238,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/panels/StationSheet.tsx",
                lineNumber: 237,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true);
}
function DifficultyBadge({ level, label, tip }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Tooltip"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TooltipTrigger"], {
                asChild: true,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Badge"], {
                    variant: "outline",
                    className: "gap-1",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$gauge$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Gauge$3e$__["Gauge"], {
                            className: "h-3 w-3"
                        }, void 0, false, {
                            fileName: "[project]/src/components/panels/StationSheet.tsx",
                            lineNumber: 444,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "flex gap-0.5",
                            children: [
                                1,
                                2,
                                3,
                                4,
                                5
                            ].map((step)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('h-1 w-1 rounded-full', step <= level ? 'bg-foreground/70' : 'bg-foreground/20')
                                }, step, false, {
                                    fileName: "[project]/src/components/panels/StationSheet.tsx",
                                    lineNumber: 447,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/components/panels/StationSheet.tsx",
                            lineNumber: 445,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/panels/StationSheet.tsx",
                    lineNumber: 443,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/panels/StationSheet.tsx",
                lineNumber: 442,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TooltipContent"], {
                children: [
                    label,
                    " ",
                    level,
                    "/5 — ",
                    tip
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/panels/StationSheet.tsx",
                lineNumber: 458,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/panels/StationSheet.tsx",
        lineNumber: 441,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/lib/simrail/endpoints.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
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
"[project]/src/components/MapView.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MapView",
    ()=>MapView
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/shared/lib/app-dynamic.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ServerGate$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ServerGate.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$SettingsMenu$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/SettingsMenu.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$TrainSearch$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/TrainSearch.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$MapChrome$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/MapChrome.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$panels$2f$TrainSheet$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/panels/TrainSheet.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$panels$2f$StationSheet$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/panels/StationSheet.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/button.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/primitives.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/select.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$hooks$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/simrail/hooks.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$geo$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/simrail/geo.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$endpoints$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/simrail/endpoints.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2f$index$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/lib/i18n/index.tsx [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$theme$2f$index$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/theme/index.tsx [app-ssr] (ecmascript)");
;
'use client';
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
/**
 * Leaflet reads `window` during module evaluation, so the map must never be
 * part of the server bundle.
 */ const LiveMap = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])(async ()=>{}, {
    loadableGenerated: {
        modules: [
            "[project]/src/components/map/LiveMap.tsx [app-client] (ecmascript, next/dynamic entry)"
        ]
    },
    ssr: false,
    loading: ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(MapSkeleton, {}, void 0, false, {
            fileName: "[project]/src/components/MapView.tsx",
            lineNumber: 38,
            columnNumber: 18
        }, ("TURBOPACK compile-time value", void 0))
});
const STORAGE_KEY = 'simrail-map:server';
const NEARBY_RADIUS_M = 10_000;
function validServerCode(value) {
    if (!value) return null;
    const lower = value.toLowerCase();
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$endpoints$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SERVER_CODE_PATTERN"].test(lower) ? lower : null;
}
function MapView({ initialServer } = {}) {
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2f$index$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["useT"])();
    const { mapStyle, accent } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$theme$2f$index$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTheme"])();
    const initialCode = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>validServerCode(initialServer), [
        initialServer
    ]);
    const [serverCode, setServerCode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(initialCode);
    const [gateOpen, setGateOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(!initialCode);
    const [selectedTrainId, setSelectedTrainId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [selectedStationId, setSelectedStationId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [followTrainId, setFollowTrainId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [focusTarget, setFocusTarget] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [layers, setLayers] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        stations: true,
        bots: true,
        nonPlayableStations: true,
        remoteStations: true,
        railwaySignals: true,
        railwaySpeed: true
    });
    const { servers, isLoading: serversLoading, error: serversError } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$hooks$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useServers"])();
    const { trains, error: trainsError } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$hooks$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTrains"])(serverCode);
    const { stations } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$hooks$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useStations"])(serverCode);
    const { getGameTime } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$hooks$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useGameTime"])(serverCode);
    // A `/[server]` link is trusted only as far as its shape — a stale bookmark
    // or typo'd code falls back to the picker once the live list says it isn't
    // real, rather than sitting on a server that will never return data.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!initialCode || servers.length === 0) return;
        if (!servers.some((s)=>s.code === initialCode && s.isActive)) {
            setServerCode(null);
            setGateOpen(true);
            window.history.replaceState(null, '', '/');
        }
    }, [
        initialCode,
        servers
    ]);
    // Restore the previous server without showing the gate again.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (serverCode || servers.length === 0) return;
        const stored = window.localStorage.getItem(STORAGE_KEY);
        if (stored && servers.some((s)=>s.code === stored && s.isActive)) {
            setServerCode(stored);
            setGateOpen(false);
            window.history.replaceState(null, '', `/${stored}`);
        }
    }, [
        servers,
        serverCode
    ]);
    const handleServerChange = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((code)=>{
        setServerCode(code);
        setGateOpen(false);
        setSelectedTrainId(null);
        setSelectedStationId(null);
        setFollowTrainId(null);
        window.localStorage.setItem(STORAGE_KEY, code);
        // A plain history update, not a Next.js navigation — this keeps the URL
        // shareable/bookmarkable per server without remounting the whole map
        // (and losing layer toggles, the open panel, etc.) on every switch.
        window.history.replaceState(null, '', `/${code}`);
    }, []);
    // Resolve every visible human at once — one batched request covers all the
    // markers and both panels.
    const rawSteamIds = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>[
            ...trains.filter((tr)=>tr.isPlayer).map((tr)=>tr.driverSteamId),
            ...stations.map((s)=>s.dispatcherSteamId)
        ], [
        trains,
        stations
    ]);
    // `trains`/`stations` get a new array reference every ~3s position poll,
    // but the actual roster of drivers/dispatchers changes far less often.
    // Without stabilising the reference here, `useSteamProfiles`'s SWR key
    // changed on every poll too, re-fetching the full (up to 100-id) Steam
    // batch every few seconds instead of once an hour — the likely cause of
    // driver/dispatcher profiles getting stuck unresolved under real load.
    const steamIdsKeyRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])('');
    const steamIdsRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])([]);
    const steamIdsKey = [
        ...new Set(rawSteamIds.filter(Boolean))
    ].sort().join(',');
    if (steamIdsKey !== steamIdsKeyRef.current) {
        steamIdsKeyRef.current = steamIdsKey;
        steamIdsRef.current = rawSteamIds;
    }
    const { profiles } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$hooks$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSteamProfiles"])(steamIdsRef.current);
    // Selections are held by id, not by object, so the panels keep re-reading
    // fresh data as the poll updates rather than freezing on a stale snapshot.
    const selectedTrain = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>trains.find((tr)=>tr.id === selectedTrainId) ?? null, [
        trains,
        selectedTrainId
    ]);
    const selectedStation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>stations.find((s)=>s.id === selectedStationId) ?? null, [
        stations,
        selectedStationId
    ]);
    const followedTrain = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>trains.find((tr)=>tr.id === followTrainId) ?? null, [
        trains,
        followTrainId
    ]);
    const nearbyTrains = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        if (!selectedStation) return [];
        return trains.map((train)=>({
                train,
                distance: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$simrail$2f$geo$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["distanceMeters"])(selectedStation.position, train.position)
            })).filter(({ distance })=>distance <= NEARBY_RADIUS_M).sort((a, b)=>a.distance - b.distance).slice(0, 12).map(({ train })=>train);
    }, [
        selectedStation,
        trains
    ]);
    const stats = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>({
            players: trains.filter((tr)=>tr.isPlayer).length,
            bots: trains.filter((tr)=>!tr.isPlayer).length,
            playerStations: stations.filter((s)=>s.isPlayerDispatched).length,
            totalStations: stations.length
        }), [
        trains,
        stations
    ]);
    /** Clicking a train follows it straight away — that is the common intent. */ const handleSelectTrain = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((train)=>{
        setSelectedStationId(null);
        setSelectedTrainId(train.id);
        setFollowTrainId(train.id);
        // Selecting something zoomed way out at the network view left it as a
        // tiny dot with no visible context — fly in (never out) the same way the
        // panel's own "centre" button does, so a click is enough on its own.
        setFocusTarget({
            ...train.position
        });
    }, []);
    const handleSelectStation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((station)=>{
        setSelectedTrainId(null);
        setFollowTrainId(null);
        setSelectedStationId(station.id);
        setFocusTarget({
            ...station.position
        });
    }, []);
    const handleToggleFollow = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((train)=>{
        setFollowTrainId((current)=>current === train.id ? null : train.id);
    }, []);
    const closeTrainSheet = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(()=>{
        setSelectedTrainId(null);
        setFollowTrainId(null);
    }, []);
    if (gateOpen || !serverCode) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ServerGate$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ServerGate"], {
            servers: servers,
            isLoading: serversLoading,
            onSelect: handleServerChange,
            accent: accent
        }, void 0, false, {
            fileName: "[project]/src/components/MapView.tsx",
            lineNumber: 210,
            columnNumber: 7
        }, this);
    }
    const activeServers = servers.filter((s)=>s.isActive);
    const panelOpen = Boolean(selectedTrain) || Boolean(selectedStation);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TooltipProvider"], {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex h-dvh w-full overflow-hidden bg-background",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "relative min-w-0 flex-1",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "absolute inset-0",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(LiveMap, {
                                trains: trains,
                                stations: stations,
                                profiles: profiles,
                                selectedTrainId: selectedTrainId,
                                selectedStationId: selectedStationId,
                                showStations: layers.stations,
                                showBots: layers.bots,
                                showNonPlayableStations: layers.nonPlayableStations,
                                showRemoteStations: layers.remoteStations,
                                showRailwaySignals: layers.railwaySignals,
                                showRailwaySpeed: layers.railwaySpeed,
                                mapStyle: mapStyle,
                                accent: accent,
                                focusTarget: focusTarget,
                                followTarget: followedTrain?.position ?? null,
                                onSelectTrain: handleSelectTrain,
                                onSelectStation: handleSelectStation
                            }, void 0, false, {
                                fileName: "[project]/src/components/MapView.tsx",
                                lineNumber: 230,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/MapView.tsx",
                            lineNumber: 229,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].header, {
                            initial: {
                                opacity: 0,
                                y: -16
                            },
                            animate: {
                                opacity: 1,
                                y: 0
                            },
                            transition: {
                                duration: 0.4,
                                ease: [
                                    0.22,
                                    1,
                                    0.36,
                                    1
                                ]
                            },
                            className: "pointer-events-none absolute inset-x-0 top-0 z-[1000] flex flex-wrap items-center gap-2 p-3 sm:p-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "glass pointer-events-auto grid h-[38px] w-[38px] shrink-0 place-items-center rounded-xl p-1.5",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                        src: "/logo.png",
                                        alt: "",
                                        className: "h-full w-full rounded-md object-contain"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/MapView.tsx",
                                        lineNumber: 263,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/MapView.tsx",
                                    lineNumber: 261,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Select"], {
                                    value: serverCode,
                                    onValueChange: handleServerChange,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectTrigger"], {
                                            className: "glass pointer-events-auto h-[38px] w-auto gap-2 rounded-xl border-none px-3 [&>svg]:ml-1",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-sm font-semibold tracking-tight",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectValue"], {
                                                    placeholder: serverCode.toUpperCase(),
                                                    children: serverCode.toUpperCase()
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/MapView.tsx",
                                                    lineNumber: 275,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/MapView.tsx",
                                                lineNumber: 270,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/MapView.tsx",
                                            lineNumber: 269,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectContent"], {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectGroup"], {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectLabel"], {
                                                        children: t.header.changeServer
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/MapView.tsx",
                                                        lineNumber: 282,
                                                        columnNumber: 19
                                                    }, this),
                                                    activeServers.map((server)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectItem"], {
                                                            value: server.code,
                                                            children: [
                                                                server.code.toUpperCase(),
                                                                " — ",
                                                                server.name
                                                            ]
                                                        }, server.code, true, {
                                                            fileName: "[project]/src/components/MapView.tsx",
                                                            lineNumber: 284,
                                                            columnNumber: 21
                                                        }, this))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/MapView.tsx",
                                                lineNumber: 281,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/MapView.tsx",
                                            lineNumber: 280,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/MapView.tsx",
                                    lineNumber: 268,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "pointer-events-auto",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$TrainSearch$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TrainSearch"], {
                                        trains: trains,
                                        profiles: profiles,
                                        onSelect: handleSelectTrain
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/MapView.tsx",
                                        lineNumber: 293,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/MapView.tsx",
                                    lineNumber: 292,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "pointer-events-auto ml-auto flex items-center gap-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "hidden sm:block",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$MapChrome$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["StatsBar"], {
                                                playerTrains: stats.players,
                                                botTrains: stats.bots,
                                                playerStations: stats.playerStations,
                                                totalStations: stats.totalStations,
                                                getGameTime: getGameTime
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/MapView.tsx",
                                                lineNumber: 301,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/MapView.tsx",
                                            lineNumber: 300,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$MapChrome$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LayersMenu"], {
                                            layers: layers,
                                            onChange: setLayers
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/MapView.tsx",
                                            lineNumber: 309,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$SettingsMenu$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SettingsMenu"], {}, void 0, false, {
                                            fileName: "[project]/src/components/MapView.tsx",
                                            lineNumber: 310,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/MapView.tsx",
                                    lineNumber: 296,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/MapView.tsx",
                            lineNumber: 253,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "pointer-events-none absolute inset-x-0 top-20 z-[1000] flex justify-center",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$MapChrome$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ErrorBanner"], {
                                error: serversError ?? trainsError
                            }, void 0, false, {
                                fileName: "[project]/src/components/MapView.tsx",
                                lineNumber: 315,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/MapView.tsx",
                            lineNumber: 314,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                            children: followedTrain && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                initial: {
                                    opacity: 0,
                                    y: 12
                                },
                                animate: {
                                    opacity: 1,
                                    y: 0
                                },
                                exit: {
                                    opacity: 0,
                                    y: 12
                                },
                                className: "absolute bottom-4 left-1/2 z-[1000] -translate-x-1/2",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                    size: "sm",
                                    variant: "secondary",
                                    className: "glass gap-2 rounded-full px-3 text-xs shadow-lg",
                                    onClick: ()=>setFollowTrainId(null),
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "h-1.5 w-1.5 animate-pulse rounded-full",
                                            style: {
                                                background: accent
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/MapView.tsx",
                                            lineNumber: 333,
                                            columnNumber: 19
                                        }, this),
                                        t.train.following,
                                        " ",
                                        followedTrain.number,
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-muted-foreground",
                                            children: "·"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/MapView.tsx",
                                            lineNumber: 338,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-muted-foreground",
                                            children: [
                                                followedTrain.velocity,
                                                " km/h"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/MapView.tsx",
                                            lineNumber: 339,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/MapView.tsx",
                                    lineNumber: 327,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/MapView.tsx",
                                lineNumber: 321,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/MapView.tsx",
                            lineNumber: 319,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/MapView.tsx",
                    lineNumber: 228,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$panels$2f$TrainSheet$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TrainSheet"], {
                    train: selectedTrain,
                    serverCode: serverCode,
                    driver: selectedTrain?.driverSteamId ? profiles.get(selectedTrain.driverSteamId) : undefined,
                    isFollowing: followTrainId !== null && followTrainId === selectedTrainId,
                    getGameTime: getGameTime,
                    onClose: closeTrainSheet,
                    onFocus: (train)=>setFocusTarget({
                            ...train.position
                        }),
                    onToggleFollow: handleToggleFollow
                }, void 0, false, {
                    fileName: "[project]/src/components/MapView.tsx",
                    lineNumber: 347,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$panels$2f$StationSheet$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["StationSheet"], {
                    station: selectedStation,
                    dispatcher: selectedStation?.dispatcherSteamId ? profiles.get(selectedStation.dispatcherSteamId) : undefined,
                    nearbyTrains: nearbyTrains,
                    onClose: ()=>setSelectedStationId(null),
                    onFocus: (station)=>setFocusTarget({
                            ...station.position
                        }),
                    onSelectTrain: handleSelectTrain
                }, void 0, false, {
                    fileName: "[project]/src/components/MapView.tsx",
                    lineNumber: 358,
                    columnNumber: 9
                }, this),
                !panelOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    onClick: ()=>setGateOpen(true),
                    className: "absolute bottom-4 right-4 z-[999] text-[10px] text-muted-foreground/50 transition-colors hover:text-muted-foreground",
                    children: t.gate.enter
                }, void 0, false, {
                    fileName: "[project]/src/components/MapView.tsx",
                    lineNumber: 374,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/MapView.tsx",
            lineNumber: 227,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/MapView.tsx",
        lineNumber: 223,
        columnNumber: 5
    }, this);
}
function MapSkeleton() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative grid h-full w-full place-items-center bg-background",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid-fade absolute inset-0"
            }, void 0, false, {
                fileName: "[project]/src/components/MapView.tsx",
                lineNumber: 390,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative flex flex-col items-center gap-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "h-8 w-8 animate-spin rounded-full border-2 border-border border-t-foreground"
                    }, void 0, false, {
                        fileName: "[project]/src/components/MapView.tsx",
                        lineNumber: 392,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-xs text-muted-foreground",
                        children: "Loading…"
                    }, void 0, false, {
                        fileName: "[project]/src/components/MapView.tsx",
                        lineNumber: 393,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/MapView.tsx",
                lineNumber: 391,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/MapView.tsx",
        lineNumber: 389,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=src_1jvkv12._.js.map