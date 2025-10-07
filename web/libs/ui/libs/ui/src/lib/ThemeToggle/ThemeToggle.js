import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { clsx } from "clsx";
import styles from "./ThemeToggle.module.scss";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ReactComponent as Sun } from "./icons/sun.svg";
import { ReactComponent as Moon } from "./icons/moon.svg";
import { Badge } from "@humansignal/ui";
import { atom, useSetAtom } from "jotai";
const THEME_OPTIONS = ["Auto", "Light", "Dark"];
const PREFERRED_COLOR_SCHEME_KEY = "preferred-color-scheme";
export const getCurrentTheme = () => {
    const themeSelection = window.localStorage.getItem(PREFERRED_COLOR_SCHEME_KEY) ?? THEME_OPTIONS[0];
    return themeSelection === THEME_OPTIONS[0]
        ? window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
            ? "Dark"
            : "Light"
        : themeSelection;
};
export const themeAtom = atom(getCurrentTheme());
export const ThemeToggle = ({ className }) => {
    const presetTheme = window.localStorage.getItem(PREFERRED_COLOR_SCHEME_KEY) ?? THEME_OPTIONS[1];
    const [theme, setTheme] = useState(presetTheme);
    const systemMode = useMemo(() => (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "Dark" : "Light"), []);
    const [appliedTheme, setAppliedTheme] = useState(presetTheme === "Auto" ? systemMode : presetTheme);
    const setThemeAtom = useSetAtom(themeAtom);
    useEffect(() => {
        if (!appliedTheme)
            return;
        document.documentElement.setAttribute("data-color-scheme", appliedTheme.toLowerCase());
    }, [appliedTheme]);
    const themeChanged = useCallback(() => {
        const length = THEME_OPTIONS.length;
        const index = (THEME_OPTIONS.indexOf(theme) + 1) % length;
        const nextTheme = THEME_OPTIONS[index];
        window.localStorage.setItem(PREFERRED_COLOR_SCHEME_KEY, nextTheme);
        setTheme(nextTheme);
        const newTheme = nextTheme === "Auto" ? systemMode : nextTheme;
        setAppliedTheme(newTheme);
        setThemeAtom(newTheme);
    }, [theme]);
    const themeLabel = useMemo(() => THEME_OPTIONS.find((option) => option.toLowerCase() === theme.toLowerCase()), [theme]);
    return (_jsxs("button", { className: clsx(styles.themeToggle, className, {
            [styles.dark]: appliedTheme === "Dark",
            [styles.light]: appliedTheme === "Light",
        }), onClick: themeChanged, type: "button", children: [_jsx("div", { className: clsx(styles.themeToggle__icon), children: _jsxs("div", { className: clsx(styles.animationWrapper), children: [_jsx(Moon, { className: clsx(styles.moon) }), _jsx(Sun, { className: clsx(styles.sun) })] }) }), _jsx("span", { className: clsx(styles.themeToggle__label), children: themeLabel }), _jsx(Badge, { variant: "beta", className: styles.betaBadge, children: "Beta" })] }));
};
export default ThemeToggle;
//# sourceMappingURL=ThemeToggle.js.map