import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Typography } from "./typography";
const meta = {
    title: "UI/Typography",
    component: Typography,
    parameters: {
        layout: "padded",
        docs: {
            description: {
                component: "A flexible typography component that provides consistent text styling across the application.",
            },
        },
    },
    argTypes: {
        variant: {
            control: { type: "select" },
            options: ["display", "headline", "title", "label", "body"],
            description: "The typography variant to use",
        },
        size: {
            control: { type: "select" },
            description: "The size variant for the selected typography variant",
        },
        fontStyle: {
            control: { type: "select" },
            options: ["normal", "italic"],
            description: "The text style to apply",
        },
        as: {
            control: { type: "text" },
            description: "Override the default HTML element",
        },
        className: {
            control: { type: "text" },
            description: "Additional CSS classes to apply",
        },
    },
    tags: ["autodocs"],
};
export default meta;
// Base story with controls
export const Default = {
    args: {
        variant: "body",
        size: "medium",
        children: "This is a sample body",
    },
};
// All variants comparison
export const AllVariants = {
    args: {
        variant: "display",
        size: "large",
        children: "Display Large",
    },
    render: () => (_jsxs("div", { className: "space-y-8", children: [_jsxs("div", { children: [_jsx("h3", { className: "text-lg font-semibold mb-4 !text-neutral-content-subtle", children: "Display Variants" }), _jsxs("div", { className: "space-y-2", children: [_jsx(Typography, { variant: "display", size: "large", children: "Display Large" }), _jsx(Typography, { variant: "display", size: "medium", children: "Display Medium" }), _jsx(Typography, { variant: "display", size: "small", children: "Display Small" })] })] }), _jsxs("div", { children: [_jsx("h3", { className: "text-lg font-semibold mb-4 !text-neutral-content-subtle", children: "Headline Variants" }), _jsxs("div", { className: "space-y-2", children: [_jsx(Typography, { variant: "headline", size: "large", children: "Headline Large" }), _jsx(Typography, { variant: "headline", size: "medium", children: "Headline Medium" }), _jsx(Typography, { variant: "headline", size: "small", children: "Headline Small" })] })] }), _jsxs("div", { children: [_jsx("h3", { className: "text-lg font-semibold mb-4 !text-neutral-content-subtle", children: "Title Variants" }), _jsxs("div", { className: "space-y-2", children: [_jsx(Typography, { variant: "title", size: "large", children: "Title Large" }), _jsx(Typography, { variant: "title", size: "medium", children: "Title Medium" }), _jsx(Typography, { variant: "title", size: "small", children: "Title Small" })] })] }), _jsxs("div", { children: [_jsx("h3", { className: "text-lg font-semibold mb-4 !text-neutral-content-subtle", children: "Label Variants" }), _jsxs("div", { className: "space-y-2", children: [_jsx(Typography, { variant: "label", size: "medium", children: "Label Medium" }), _jsx(Typography, { variant: "label", size: "small", children: "Label Small" }), _jsx(Typography, { variant: "label", size: "smaller", children: "Label Smaller" }), _jsx(Typography, { variant: "label", size: "smallest", children: "Label Smallest" })] })] }), _jsxs("div", { children: [_jsx("h3", { className: "text-lg font-semibold mb-4 !text-neutral-content-subtle", children: "Body Variants" }), _jsxs("div", { className: "space-y-2", children: [_jsx(Typography, { variant: "body", size: "medium", children: "Body Medium" }), _jsx(Typography, { variant: "body", size: "small", children: "Body Small" }), _jsx(Typography, { variant: "body", size: "smaller", children: "Body Smaller" }), _jsx(Typography, { variant: "body", size: "smallest", children: "Body Smallest" })] })] })] })),
    parameters: {
        docs: {
            description: {
                story: "A comprehensive view of all typography variants and their sizes for easy comparison.",
            },
        },
    },
};
// Style variations
export const FontStyles = {
    args: {
        variant: "headline",
        size: "large",
        fontStyle: "normal",
        children: "Normal Style - The quick brown fox jumps over the lazy dog",
    },
    render: () => (_jsxs("div", { className: "space-y-4", children: [_jsx(Typography, { variant: "headline", size: "large", fontStyle: "normal", children: "Normal Style - The quick brown fox jumps over the lazy dog" }), _jsx(Typography, { variant: "headline", size: "large", fontStyle: "italic", children: "Italic Style - The quick brown fox jumps over the lazy dog" }), _jsx(Typography, { variant: "body", size: "medium", fontStyle: "normal", children: "Normal body text - The quick brown fox jumps over the lazy dog" }), _jsx(Typography, { variant: "body", size: "medium", fontStyle: "italic", children: "Italic body text - The quick brown fox jumps over the lazy dog" })] })),
    parameters: {
        docs: {
            description: {
                story: "Typography component supports both normal and italic text styles.",
            },
        },
    },
};
// Custom elements
export const CustomElements = {
    args: {
        variant: "headline",
        size: "large",
        as: "h1",
        children: "This renders as an H1 element",
    },
    render: () => (_jsxs("div", { className: "space-y-4", children: [_jsx(Typography, { variant: "headline", size: "large", as: "h1", children: "This renders as an H1 element" }), _jsx(Typography, { variant: "title", size: "medium", as: "h2", children: "This renders as an H2 element" }), _jsx(Typography, { variant: "body", size: "medium", as: "span", children: "This renders as a span element" }), _jsx(Typography, { variant: "label", size: "small", as: "label", children: "This renders as a label element" }), _jsx(Typography, { variant: "body", size: "small", as: "div", children: "This renders as a div element" })] })),
    parameters: {
        docs: {
            description: {
                story: "Use the `as` prop to override the default HTML element while maintaining the typography styles.",
            },
        },
    },
};
// Color variations
export const Colors = {
    args: {
        variant: "body",
        size: "medium",
        children: "This text demonstrates different neutral content colors",
    },
    render: () => (_jsxs("div", { className: "space-y-4", children: [_jsx(Typography, { variant: "headline", size: "medium", className: "text-neutral-content", children: "Default Color - Primary content with full contrast" }), _jsx(Typography, { variant: "body", size: "medium", className: "text-neutral-content-subtle", children: "Subtle Color - Secondary content with reduced contrast" }), _jsx(Typography, { variant: "body", size: "medium", className: "text-neutral-content-subtler", children: "Subtler Color - Tertiary content with further reduced contrast" }), _jsx(Typography, { variant: "body", size: "medium", className: "text-neutral-content-subtlest", children: "Subtlest Color - Quaternary content with minimal contrast" }), _jsx(Typography, { variant: "body", size: "medium", className: "text-negative-content", children: "Negative Color - Negative content with full contrast" }), _jsx(Typography, { variant: "body", size: "medium", className: "text-primary-content", children: "Primary content color (text-primary-content) - overrides default neutral" }), _jsx(Typography, { variant: "body", size: "medium", className: "text-positive-content", children: "Positive content color (text-positive-content) - overrides default neutral" }), _jsx(Typography, { variant: "body", size: "medium", className: "text-accent-grape-dark", children: "Accent grape dark color (text-accent-grape-dark) - overrides default neutral" })] })),
    parameters: {
        docs: {
            description: {
                story: "Typography component supports different neutral content colors for creating visual hierarchy and emphasis. The component also automatically detects text color classes in the className prop and prevents the default text-neutral-content from overriding them, allowing custom colors to work properly.",
            },
        },
    },
};
// Composition example
export const Composition = {
    args: {
        variant: "headline",
        size: "medium",
        children: "Composition Example",
    },
    render: () => (_jsx("div", { className: "space-y-6", children: _jsxs("div", { className: "p-4 border rounded-lg", children: [_jsx(Typography, { variant: "headline", size: "medium", className: "mb-2", children: "Composition Example" }), _jsxs(Typography, { variant: "body", size: "medium", className: "mb-4", children: ["This example shows how ", _jsx("strong", { children: "typography components" }), " can be used together. You can customize the variant, size, and style using the controls below."] }), _jsx(Typography, { variant: "label", size: "small", fontStyle: "italic", className: "text-neutral-content-subtle", children: "Use the Storybook controls to experiment with different typography options." })] }) })),
    parameters: {
        docs: {
            description: {
                story: "A composition example showing how typography components work together in a real-world context.",
            },
        },
    },
};
//# sourceMappingURL=typography.stories.js.map