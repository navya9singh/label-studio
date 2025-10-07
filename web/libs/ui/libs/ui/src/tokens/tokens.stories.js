import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useRef, useEffect } from "react";
import LinkTo from "@storybook/addon-links/react";
import { useAtom, useAtomValue, useSetAtom } from "jotai";
import { atomWithStorage } from "jotai/utils";
import { evaluatedThemeAtom } from "../../../storybook/addons/theme-toggle/atoms";
// @ts-ignore: JS module without types
import designTokens from "./tokens";
const pxToRem = (px) => `${px / 16}rem`;
// Token categories and their descriptions
const categoryDescriptions = {
    colors: "Color tokens for UI elements including semantic, and scale colors",
    spacing: "Spacing values for layout, padding, margins, and positioning",
    typography: "Typography tokens for font families, font sizes, font weights, line heights, and letter spacing",
    cornerRadius: "Corner radius values for UI components with rounded edges",
};
// Color subcategories and their descriptions
const colorSubcategoryDescriptions = {
    primitives: "Base color scales for the design system",
    neutral: "Neutral colors for backgrounds, text, borders, and other UI elements",
    accent: "Accent colors for highlighting and distinguishing UI elements",
    primary: "Primary brand colors for key UI elements and interactions",
    negative: "Negative/danger colors for error states and destructive actions",
    positive: "Positive/success colors for confirmations and success states",
    warning: "Warning colors for cautionary messages and states",
};
// Component to render a token value
const TokenValue = ({ token, tokenName }) => {
    const theme = useAtomValue(evaluatedThemeAtom);
    // Determine token type
    const isColor = typeof token === "string" && token.includes("--color-");
    const isSpacing = typeof token === "string" && token.includes("--spacing-");
    const isTypography = typeof token === "string" &&
        (token.includes("--font-size-") ||
            token.includes("--line-height-") ||
            token.includes("--letter-spacing-") ||
            token.includes("--font-family-") ||
            token.includes("--font-weight-"));
    const isCornerRadius = typeof token === "string" && token.includes("--corner-radius-");
    // Create a ref to access computed values
    const [computedValue, setComputedValue] = useState("");
    const elementRef = useRef(null);
    const computedValueRef = useRef(computedValue);
    computedValueRef.current = computedValue;
    // Get the computed value when the component mounts
    useEffect(() => {
        const handleComputedValue = () => {
            if (elementRef.current && token.includes("var(")) {
                // Extract the CSS variable name from the token string
                const varName = token.match(/var\((.*?)\)/)?.[1] || "";
                if (varName) {
                    // Get the computed style for the variable
                    const computedStyle = getComputedStyle(document.body).getPropertyValue(varName).trim();
                    if (computedStyle !== computedValueRef.current) {
                        setComputedValue(computedStyle);
                    }
                }
            }
        };
        handleComputedValue();
    }, [token, theme]);
    const handleCopy = (e) => {
        // Copy token name to clipboard
        navigator.clipboard.writeText(token);
        // Find and show the copy indicator
        const parent = e.currentTarget;
        const copyIndicator = parent.querySelector(".copy-indicator");
        if (copyIndicator) {
            copyIndicator.style.bottom = "8px";
            copyIndicator.style.opacity = "1";
            // Hide after a delay
            setTimeout(() => {
                copyIndicator.style.bottom = "-30px";
                copyIndicator.style.opacity = "0";
            }, 1500);
        }
    };
    // Get the token value name and path
    const tokens = tokenName.split(".");
    let tokenValueName = tokens.pop() || tokenName;
    if (tokenValueName === "DEFAULT") {
        tokenValueName = tokens.pop() || tokenName;
    }
    return (_jsxs("div", { ref: elementRef, className: "flex flex-col p-4 border border-neutral-border rounded-lg mb-2 cursor-pointer relative overflow-hidden transition-all duration-200 hover:shadow-md", onClick: handleCopy, title: `Click to copy: ${tokenName}`, children: [isColor && (_jsx("div", { className: "flex flex-col gap-2 mb-3", children: _jsx("div", { className: "w-full h-16 bg-neutral-surface rounded border border-neutral-border shadow-inner", style: { backgroundColor: token } }) })), isSpacing && (_jsx("div", { className: "mb-3 h-16 flex items-center justify-center px-4", children: _jsx("div", { className: "h-2 rounded min-w-1 relative", style: {
                        width: token,
                        background: "linear-gradient(90deg, #6366F1 0%, #A855F7 100%)",
                    } }) })), isTypography && (_jsxs("div", { className: "mb-3 h-16 flex items-center justify-center overflow-hidden", children: [token.includes("--font-size-") && (_jsx("div", { className: "whitespace-nowrap leading-tight", style: {
                            fontSize: token,
                        }, children: "Aa" })), token.includes("--line-height-") && (_jsx("div", { className: "relative w-3/5 h-10", children: _jsx("div", { className: "w-full flex items-center justify-center text-xs text-primary-content relative", style: {
                                height: token,
                                backgroundColor: "rgba(99, 102, 241, 0.2)",
                            }, children: "Line Height" }) })), token.includes("--letter-spacing-") && (_jsx("div", { className: "text-sm relative px-4", style: {
                            letterSpacing: token,
                        }, children: "LETTER SPACING" })), token.includes("--font-family-") && (_jsx("div", { className: "text-sm relative px-4", style: {
                            fontFamily: token,
                        }, children: "Font Family" })), token.includes("--font-weight-") && (_jsx("div", { className: "text-sm relative px-4", style: {
                            fontWeight: token,
                        }, children: "Font Weight" }))] })), isCornerRadius && (_jsx("div", { className: "mb-3 h-16 flex items-center justify-center relative", children: _jsx("div", { className: "w-3/5 h-10 bg-primary-surface-content-subtle text-primary-surface-content-boldest border border-dashed border-primary-border", style: {
                        borderRadius: token,
                    } }) })), _jsx("div", { className: "flex justify-between", children: _jsxs("div", { className: "flex-1 flex flex-col gap-1", children: [_jsxs("div", { className: "flex justify-between items-center", children: [_jsxs("div", { className: "flex flex-col", children: [_jsx("div", { className: "text-neutral-content text-sm font-bold break-words", children: tokenValueName }), _jsx("div", { className: "text-[10px] text-neutral-content-subtlest -mt-1", children: tokens.join(".") })] }), _jsx("span", { className: "text-xs text-neutral-content text-right", children: computedValue || "..." })] }), _jsx("div", { className: "text-xs font-bold text-neutral-content-subtler text-center break-all flex-shrink-0 bg-neutral-surface p-0.5 rounded", children: token.replace("var(", "").replace(")", "") })] }) }), _jsx("div", { className: "copy-indicator absolute -bottom-7 right-2 bg-neutral-inverted-surface text-neutral-inverted-content px-2 py-1 rounded text-xs opacity-0 transition-all duration-300 z-10", children: "Copied!" })] }));
};
const searchAtom = atomWithStorage("tokensSearch", "");
const activeCategoryAtom = atomWithStorage("tokensActiveCategory", "all");
const activeColorSubcategoryAtom = atomWithStorage("tokensActiveColorSubcategory", "all");
// Component for the token catalog
const TokenCatalog = () => {
    const [searchTerm, setSearchTerm] = useAtom(searchAtom);
    const [activeCategory, setActiveCategory] = useAtom(activeCategoryAtom);
    const [activeColorSubcategory, setActiveColorSubcategory] = useAtom(activeColorSubcategoryAtom);
    // Function to flatten nested token objects into a searchable format
    const flattenTokens = (obj, prefix = "") => {
        const result = {};
        for (const key in obj) {
            const newPrefix = prefix ? `${prefix}.${key}` : key;
            if (typeof obj[key] === "object" && obj[key] !== null) {
                Object.assign(result, flattenTokens(obj[key], newPrefix));
            }
            else {
                result[newPrefix] = obj[key];
            }
        }
        return result;
    };
    // Get all tokens in a flat structure
    const allTokens = flattenTokens(designTokens);
    // Filter tokens based on search and category filters
    const filteredTokens = Object.entries(allTokens).filter(([name, value]) => {
        // Filter by search term
        const matchesSearch = searchTerm === "" ||
            name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            String(value).toLowerCase().includes(searchTerm.toLowerCase());
        // Filter by category
        const matchesCategory = activeCategory === "all" || name.startsWith(activeCategory);
        // Filter by color subcategory if in colors category
        const matchesColorSubcategory = !name.startsWith("colors") ||
            activeColorSubcategory === "all" ||
            (activeColorSubcategory === "primitives"
                ? !name.startsWith("colors.neutral") &&
                    !name.startsWith("colors.primary") &&
                    !name.startsWith("colors.negative") &&
                    !name.startsWith("colors.positive") &&
                    !name.startsWith("colors.warning") &&
                    !name.startsWith("colors.accent") &&
                    name.startsWith("colors.")
                : name.startsWith(`colors.${activeColorSubcategory}`));
        return matchesSearch && matchesCategory && matchesColorSubcategory;
    });
    // Group filtered tokens by their top-level category
    const groupedTokens = filteredTokens.reduce((acc, [name, value]) => {
        const topCategory = name.split(".")[0];
        if (!acc[topCategory]) {
            acc[topCategory] = [];
        }
        acc[topCategory].push([name, value]);
        return acc;
    }, {});
    return (_jsxs("div", { className: "token-catalog p-8", children: [_jsxs("div", { className: "mb-6", children: [_jsx("input", { type: "text", placeholder: "Search tokens by name or value...", value: searchTerm, onChange: (e) => setSearchTerm(e.target.value), className: "p-2 rounded border border-neutral-border bg-neutral-background text-neutral-content focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-focus-outline w-full text-sm mb-4" }), _jsxs("div", { className: "flex gap-2 mb-4 flex-wrap", children: [_jsx("button", { type: "button", onClick: () => {
                                    setActiveCategory("all");
                                    setActiveColorSubcategory("all");
                                }, className: `py-1.5 px-3 rounded border text-sm cursor-pointer ${activeCategory === "all"
                                    ? "bg-primary-surface border-primary-border text-primary-surface-content"
                                    : "bg-neutral-surface border-neutral-border"}`, children: "All Categories" }), Object.keys(categoryDescriptions).map((category) => (_jsx("button", { type: "button", onClick: () => {
                                    setActiveCategory(category);
                                    if (category !== "colors") {
                                        setActiveColorSubcategory("all");
                                    }
                                }, className: `py-1.5 px-3 rounded border text-sm cursor-pointer ${activeCategory === category
                                    ? "bg-primary-surface border-primary-border text-primary-surface-content"
                                    : "bg-neutral-surface border-neutral-border"}`, children: category }, category)))] }), activeCategory === "colors" && (_jsxs("div", { className: "flex gap-2 mb-4 flex-wrap", children: [_jsx("button", { type: "button", onClick: () => setActiveColorSubcategory("all"), className: `py-1.5 px-3 rounded border text-sm cursor-pointer ${activeColorSubcategory === "all"
                                    ? "bg-primary-surface border-primary-border text-primary-surface-content"
                                    : "bg-neutral-surface border-neutral-border"}`, children: "All Colors" }), Object.keys(colorSubcategoryDescriptions).map((subcategory) => (_jsx("button", { type: "button", onClick: () => {
                                    setActiveColorSubcategory(subcategory);
                                }, className: `py-1.5 px-3 rounded border text-sm cursor-pointer ${activeColorSubcategory === subcategory
                                    ? "bg-primary-surface border-primary-border text-primary-surface-content"
                                    : "bg-neutral-surface border-neutral-border"}`, children: subcategory }, subcategory)))] }))] }), Object.keys(groupedTokens).length === 0 ? (_jsxs("div", { className: "text-center my-10 text-neutral-content-subtler", children: ["No tokens found matching \"", searchTerm, "\""] })) : (Object.entries(groupedTokens).map(([category, tokens]) => (_jsxs("div", { className: "category-section mb-10", children: [_jsxs("h2", { className: "text-lg m-0 mb-2 pb-2 border-b border-neutral-border", children: [category, " (", tokens.length, ")"] }), _jsx("p", { className: "text-sm m-0 mb-4 text-neutral-content-subtler", children: categoryDescriptions[category] || "Design tokens in this category" }), _jsx("div", { className: "grid gap-4", style: { gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))" }, children: tokens.map(([name, value]) => (_jsx(TokenValue, { token: value, tokenName: name }, name))) })] }, category))))] }));
};
// Component to display design tokens organized by categories
const TokenCategorized = () => {
    const setSearchTerm = useSetAtom(searchAtom);
    const setActiveCategory = useSetAtom(activeCategoryAtom);
    const setActiveColorSubcategory = useSetAtom(activeColorSubcategoryAtom);
    // Helper function to generate a color palette for the colors category
    const generateColorPalette = () => {
        return (_jsxs("div", { className: "flex flex-col gap-4", children: [_jsxs("div", { className: "flex gap-16", children: [_jsx("div", { className: "flex gap-3 items-center", children: ["primary", "positive", "warning", "negative", "neutral"].map((color) => (_jsxs("div", { className: "flex flex-col items-center w-13", children: [_jsx("div", { className: "w-12 h-12 rounded border border-neutral-border", style: { backgroundColor: `var(--color-${color}-surface)` }, title: `${color}` }), _jsx("div", { className: "text-xs", children: color })] }, color))) }), _jsx("div", { className: "flex gap-3 items-center", children: ["grape", "blueberry", "kale", "kiwi", "mango", "persimmon"].map((color) => (_jsxs("div", { className: "flex flex-col items-center w-13", children: [_jsx("div", { className: "w-12 h-12 rounded border border-neutral-border", style: { backgroundColor: `var(--color-${color}-500)` }, title: `${color}` }), _jsx("div", { className: "text-xs", children: color })] }, color))) })] }), _jsx("div", { className: "flex flex-wrap gap-4", children: Object.entries(colorSubcategoryDescriptions).map(([subCategory, subDescription]) => (_jsxs(LinkTo, { kind: "design-tokens", story: "tokens-catalog", className: "flex-1 basis-[300px] border border-neutral-border rounded-lg p-4 cursor-pointer relative overflow-hidden hover:shadow-md transition-all duration-200", onClick: () => {
                            setSearchTerm("");
                            setActiveCategory("colors");
                            setActiveColorSubcategory(subCategory);
                        }, children: [!["primitives", "neutral", "accent"].includes(subCategory) && (_jsx("div", { className: "absolute top-0 right-0 w-15 h-15 opacity-30 rounded-bl-full border-l border-b border-neutral-border", style: { backgroundColor: `var(--color-${subCategory}-surface)` } })), ["primitives", "neutral", "accent"].includes(subCategory) && (_jsxs("div", { className: "absolute top-0 right-0 w-15 h-15 opacity-30 overflow-hidden border-l border-b border-neutral-border", children: [_jsxs("div", { className: "flex", children: [_jsx("div", { className: "w-5 h-5", style: {
                                                    backgroundColor: `var(--color-${subCategory === "primitives"
                                                        ? "grape-500"
                                                        : subCategory === "neutral"
                                                            ? "neutral-surface"
                                                            : "accent-grape-bold"})`,
                                                } }), _jsx("div", { className: "w-5 h-5", style: {
                                                    backgroundColor: `var(--color-${subCategory === "primitives"
                                                        ? "blueberry-500"
                                                        : subCategory === "neutral"
                                                            ? "neutral-surface-hover"
                                                            : "accent-blueberry-bold"})`,
                                                } }), _jsx("div", { className: "w-5 h-5", style: {
                                                    backgroundColor: `var(--color-${subCategory === "primitives"
                                                        ? "kale-500"
                                                        : subCategory === "neutral"
                                                            ? "neutral-surface-active"
                                                            : "accent-kale-bold"})`,
                                                } })] }), _jsxs("div", { className: "flex", children: [_jsx("div", { className: "w-5 h-5", style: {
                                                    backgroundColor: `var(--color-${subCategory === "primitives"
                                                        ? "kiwi-500"
                                                        : subCategory === "neutral"
                                                            ? "neutral-border"
                                                            : "accent-kiwi-bold"})`,
                                                } }), _jsx("div", { className: "w-5 h-5", style: {
                                                    backgroundColor: `var(--color-${subCategory === "primitives"
                                                        ? "mango-500"
                                                        : subCategory === "neutral"
                                                            ? "neutral-border-subtle"
                                                            : "accent-mango-bold"})`,
                                                } }), _jsx("div", { className: "w-5 h-5", style: {
                                                    backgroundColor: `var(--color-${subCategory === "primitives"
                                                        ? "persimmon-500"
                                                        : subCategory === "neutral"
                                                            ? "neutral-border-subtler"
                                                            : "accent-persimmon-bold"})`,
                                                } })] }), _jsxs("div", { className: "flex", children: [_jsx("div", { className: "w-5 h-5", style: {
                                                    backgroundColor: `var(--color-${subCategory === "primitives"
                                                        ? "plum-500"
                                                        : subCategory === "neutral"
                                                            ? "neutral-content"
                                                            : "accent-plum-bold"})`,
                                                } }), _jsx("div", { className: "w-5 h-5", style: {
                                                    backgroundColor: `var(--color-${subCategory === "primitives"
                                                        ? "fig-500"
                                                        : subCategory === "neutral"
                                                            ? "neutral-content-subtle"
                                                            : "accent-fig-bold"})`,
                                                } }), _jsx("div", { className: "w-5 h-5", style: {
                                                    backgroundColor: `var(--color-${subCategory === "primitives"
                                                        ? "sand-500"
                                                        : subCategory === "neutral"
                                                            ? "neutral-content-subtler"
                                                            : "accent-sand-bold"})`,
                                                } })] })] })), _jsx("h3", { className: "text-base mb-2", children: subCategory }), _jsx("p", { className: "text-sm text-neutral-content-subtler relative z-10", children: subDescription })] }, subCategory))) })] }));
    };
    const RawColorsPalette = () => {
        return (_jsxs("div", { className: "flex flex-col gap-4", children: [_jsxs("div", { className: "flex flex-col gap-1", children: [_jsx("h3", { className: "text-base", children: "Raw Color Values" }), _jsx("p", { className: "text-sm text-neutral-content-subtler", children: "These color tokens have raw RGB values available for creating translucent colors with custom opacity. The same code will automatically adapt to dark mode." })] }), _jsxs("div", { className: "flex flex-col gap-6", children: [_jsxs("div", { className: "mt-2", children: [_jsx("h4", { className: "text-sm font-semibold mb-2", children: "Primary Color with Different Opacities" }), _jsx("div", { className: "flex gap-4", children: [10, 25, 50, 75, 100].map((opacity) => (_jsxs("div", { className: "flex flex-col items-center", children: [_jsx("div", { className: "w-12 h-12 rounded bg-neutral-surface border border-neutral-border mb-1", style: { backgroundColor: `rgb(var(--color-primary-surface-raw) / ${opacity}%)` } }), _jsxs("span", { className: "text-xs", children: [opacity, "%"] })] }, opacity))) }), _jsx("div", { className: "mt-3 bg-neutral-surface p-2 rounded text-xs font-mono", children: "background-color: rgb(var(--color-primary-surface-raw) / 50%);" })] }), _jsxs("div", { children: [_jsx("h4", { className: "text-sm font-semibold mb-2", children: "Shadow Example" }), _jsx("div", { className: "flex gap-4", children: _jsx("div", { className: "flex flex-col items-center", children: _jsx("div", { className: "w-16 h-16 rounded bg-neutral-surface flex items-center justify-center", style: {
                                                boxShadow: "0 4px 8px rgb(var(--color-neutral-shadow-raw) / 15%)",
                                            }, children: _jsx("span", { className: "text-xs text-center", children: "Neutral Shadow" }) }) }) }), _jsx("div", { className: "mt-3 bg-neutral-surface p-2 rounded text-xs font-mono", children: "box-shadow: 0 4px 8px rgb(var(--color-neutral-shadow-raw) / 15%);" })] })] })] }));
    };
    // Helper function to generate a spacing visualization
    const generateSpacingPreview = () => {
        return (_jsx("div", { className: "flex flex-col gap-2 mt-4 items-start", children: ["100", "200", "400", "800"].map((size) => (_jsxs("div", { className: "flex flex-col", children: [_jsx("div", { className: "h-5 bg-primary-surface text-primary-content rounded relative", style: { width: `var(--spacing-${size})` }, title: `spacing-${size}` }), _jsx("div", { className: "text-xs", children: size })] }, size))) }));
    };
    // Helper function to generate a typography preview
    const generateTypographyPreview = () => {
        return (_jsxs("div", { className: "flex flex-col gap-2 mt-4", children: [_jsxs("div", { style: { fontSize: "var(--font-size-12)", lineHeight: "var(--line-height-16)" }, children: ["Font Size 12: ", pxToRem(12)] }), _jsxs("div", { style: { fontSize: "var(--font-size-14)", lineHeight: "var(--line-height-20)" }, children: ["Font Size 14: ", pxToRem(14)] }), _jsxs("div", { style: { fontSize: "var(--font-size-16)", lineHeight: "var(--line-height-24)" }, children: ["Font Size 16: ", pxToRem(16)] })] }));
    };
    // Helper function to generate a corner radius preview
    const generateCornerRadiusPreview = () => {
        return (_jsx("div", { className: "flex gap-4 mt-4", children: ["small", "medium", "large"].map((size) => (_jsx("div", { className: "w-15 h-10 bg-primary-surface-content-subtle text-primary-surface-content-boldest border border-dashed border-primary-border flex items-center justify-center text-xs", style: { borderRadius: `var(--corner-radius-${size})` }, title: `corner-radius-${size}`, children: size }, size))) }));
    };
    // Get the appropriate preview for each category
    const getCategoryPreview = (category) => {
        switch (category) {
            case "colors":
                return generateColorPalette();
            case "spacing":
                return generateSpacingPreview();
            case "typography":
                return generateTypographyPreview();
            case "cornerRadius":
                return generateCornerRadiusPreview();
            default:
                return null;
        }
    };
    return (_jsxs("div", { className: "p-8", children: [_jsx("h1", { className: "text-2xl mb-6", children: "Design Tokens" }), _jsx("p", { className: "mb-6", children: "Browse through our design tokens organized by category. These tokens are the foundation of our design system." }), _jsx("div", { className: "flex flex-col gap-12", children: Object.entries(categoryDescriptions).map(([category, description]) => (_jsxs("div", { className: "flex flex-col gap-4", children: [_jsxs("div", { className: "flex flex-col gap-2", children: [_jsx("h2", { className: "text-xl", children: category.replace(/-/g, " ").replace(/\b\w/g, (char) => char.toUpperCase()) }), _jsx("p", { className: "text-neutral-content-subtler", children: description })] }), getCategoryPreview(category), category === "colors" && (_jsx("div", { className: "mt-4", children: _jsx(RawColorsPalette, {}) })), category !== "colors" && (_jsx(LinkTo, { kind: "design-tokens", story: "tokens-catalog", className: "block border border-neutral-border rounded-lg p-4 cursor-pointer mt-6 hover:shadow-md transition-all duration-200", onClick: () => {
                                setSearchTerm("");
                                setActiveCategory(category);
                            }, children: _jsxs("p", { className: "text-sm", children: ["View all ", category, " tokens \u2192"] }) }))] }, category))) })] }));
};
const meta = {
    title: "Design/Tokens",
    tags: ["!autodocs"],
    parameters: {
        layout: "fullscreen",
        docs: {
            description: {
                component: "A catalog of all available design tokens in the system. Click on any token to copy its path.",
            },
        },
    },
};
export default meta;
export const TokensIndex = {
    render: () => _jsx(TokenCategorized, {}),
    name: "Index",
    parameters: {
        docs: {
            description: {
                story: "Design tokens organized by their categories for easier navigation.",
            },
        },
    },
};
export const TokensCatalog = {
    render: () => _jsx(TokenCatalog, {}),
    name: "Catalog",
    parameters: {
        docs: {
            description: {
                story: "All design tokens displayed in a searchable and filterable grid.",
            },
        },
    },
};
//# sourceMappingURL=tokens.stories.js.map