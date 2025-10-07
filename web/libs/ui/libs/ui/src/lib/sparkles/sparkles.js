import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React from "react";
import { IconSparkle } from "@humansignal/icons";
import { usePrefersReducedMotion, useRandomInterval } from "../../../hooks/hooks";
import styles from "./sparkles.module.scss";
import clsx from "clsx";
import { randomPositionAvoidingCenter } from "./utils";
export const Sparkles = ({ color = "var(--color-neutral-on-dark-icon)", buttonSize = 28, areaShape = "circle", areaRadius, areaWidth, areaHeight, cutoutShape = "circle", cutoutRadius, cutoutWidth, cutoutHeight, sparkleCount = 2, sparkleSizeMin = 10, sparkleSizeMax = 14, sparkleLifetime = 3000, sparkleBaseIntervalMin = 800, sparkleBaseIntervalMax = 1600, sparkleJitter = 600, sparkleMinDistance = 8, sparkleMinSizeDiff = 4, disableAnimation = false, children, className, "data-testid": dataTestId, showArea = false, }) => {
    if (disableAnimation) {
        return (_jsx("span", { className: clsx("inline-block relative pointer-events-none", className), style: { width: buttonSize, height: buttonSize }, "aria-hidden": "true", "data-testid": dataTestId, children: _jsx("span", { className: "relative z-[1] pointer-events-auto", children: children }) }));
    }
    const [sparkles, setSparkles] = React.useState(() => []);
    const prefersReducedMotion = usePrefersReducedMotion();
    // Calculate defaults
    const _areaRadius = areaRadius ?? buttonSize / 2;
    const _areaWidth = areaWidth ?? buttonSize;
    const _areaHeight = areaHeight ?? buttonSize;
    const _cutoutRadius = cutoutRadius ?? buttonSize / 2 - 2;
    const _cutoutWidth = cutoutShape === "rect" ? (cutoutWidth ?? buttonSize / 2) : cutoutWidth;
    const _cutoutHeight = cutoutShape === "rect" ? (cutoutHeight ?? buttonSize / 2) : cutoutHeight;
    // Helper to get a random position avoiding the center cutout
    const getRandomPosition = React.useCallback(() => {
        const center = { x: buttonSize / 2, y: buttonSize / 2 };
        const options = {
            areaShape,
            areaRadius: _areaRadius,
            areaWidth: _areaWidth,
            areaHeight: _areaHeight,
            cutoutShape,
            cutoutRadius: _cutoutRadius,
            cutoutWidth: _cutoutWidth,
            cutoutHeight: _cutoutHeight,
            center,
        };
        return randomPositionAvoidingCenter(options);
    }, [
        areaShape,
        _areaRadius,
        _areaWidth,
        _areaHeight,
        cutoutShape,
        _cutoutRadius,
        _cutoutWidth,
        _cutoutHeight,
        buttonSize,
    ]);
    // Randomize interval for each sparkle cycle
    const getRandomInterval = () => {
        const base = Math.floor(Math.random() * (sparkleBaseIntervalMax - sparkleBaseIntervalMin + 1) + sparkleBaseIntervalMin);
        const jitter = Math.floor(Math.random() * (2 * sparkleJitter + 1) - sparkleJitter);
        return Math.max(200, base + jitter);
    };
    const [interval, setIntervalState] = React.useState(getRandomInterval());
    useRandomInterval(() => {
        const now = Date.now();
        const nextSparkles = sparkles.filter((sp) => now - sp.createdAt < sparkleLifetime);
        if (nextSparkles.length < sparkleCount) {
            const size = Math.floor(Math.random() * (sparkleSizeMax - sparkleSizeMin + 1) + sparkleSizeMin);
            const { top, left } = getRandomPosition();
            const farEnough = nextSparkles.length === 0 ||
                nextSparkles.every((sp) => {
                    const dx = Number.parseFloat(sp.style.left) + sp.size / 2 - left;
                    const dy = Number.parseFloat(sp.style.top) + sp.size / 2 - top;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    const sizeDiff = Math.abs(sp.size - size);
                    // Relaxed: allow closer sparkles and smaller size differences
                    return dist >= Math.max(2, sparkleMinDistance / 2) && sizeDiff >= Math.max(1, sparkleMinSizeDiff / 2);
                });
            if (farEnough) {
                nextSparkles.push({
                    id: `${Date.now()}-${Math.random()}`,
                    createdAt: Date.now(),
                    color,
                    size,
                    style: {
                        position: "absolute",
                        top: `${top - size / 2}px`,
                        left: `${left - size / 2}px`,
                        pointerEvents: "none",
                        zIndex: 2,
                    },
                });
            }
        }
        setSparkles(nextSparkles);
        setIntervalState(getRandomInterval());
    }, prefersReducedMotion ? null : interval, prefersReducedMotion ? null : interval);
    return (_jsxs("span", { className: clsx("inline-block relative pointer-events-none", className), style: { width: buttonSize, height: buttonSize }, "aria-hidden": "true", "data-testid": dataTestId, children: [_jsx("span", { className: "relative z-[1] pointer-events-auto", children: children }), showArea && (_jsxs("svg", { width: buttonSize, height: buttonSize, className: "absolute top-0 left-0 z-[2] pointer-events-none sparkles-area-overlay", children: [_jsx("title", { children: "Sparkles area overlay" }), _jsx("defs", { children: _jsxs("mask", { id: "sparkles-area-mask", children: [areaShape === "circle" ? (_jsx("circle", { cx: buttonSize / 2, cy: buttonSize / 2, r: _areaRadius, fill: "currentColor" })) : (_jsx("rect", { x: (buttonSize - _areaWidth) / 2, y: (buttonSize - _areaHeight) / 2, width: _areaWidth, height: _areaHeight, fill: "currentColor" })), cutoutShape === "circle" ? (_jsx("circle", { cx: buttonSize / 2, cy: buttonSize / 2, r: _cutoutRadius, fill: "currentColor" })) : cutoutShape === "rect" && _cutoutWidth && _cutoutHeight ? (_jsx("rect", { x: buttonSize / 2 - _cutoutWidth / 2, y: buttonSize / 2 - _cutoutHeight / 2, width: _cutoutWidth, height: _cutoutHeight, fill: "currentColor" })) : null] }) }), areaShape === "circle" ? (_jsx("circle", { cx: buttonSize / 2, cy: buttonSize / 2, r: _areaRadius, fill: "currentColor", fillOpacity: 0.5, mask: "url(#sparkles-area-mask)" })) : (_jsx("rect", { x: (buttonSize - _areaWidth) / 2, y: (buttonSize - _areaHeight) / 2, width: _areaWidth, height: _areaHeight, fill: "currentColor", fillOpacity: 0.5, mask: "url(#sparkles-area-mask)" }))] })), sparkles.map((sparkle) => (_jsx(IconSparkle, { color: sparkle.color, width: sparkle.size, height: sparkle.size, style: {
                    top: sparkle.style.top,
                    left: sparkle.style.left,
                }, className: clsx("absolute pointer-events-none z-10", styles.sparkle) }, sparkle.id)))] }));
};
Sparkles.displayName = "Sparkles";
//# sourceMappingURL=sparkles.js.map