import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Button, buttonVariant } from "./button";
import { IconAnnotationGroundTruth, IconCrossAlt } from "@humansignal/icons";
const meta = {
    component: Button,
    title: "UI/Button",
    argTypes: {
        disabled: { control: "boolean" },
        waiting: { control: "boolean" },
        look: { control: "select" },
        size: { control: "select" },
        align: { control: "select" },
        leading: { control: false },
        trailing: { control: false },
    },
};
export default meta;
export const Primary = {
    args: {
        children: "Default Button",
        className: "w-[200px]",
    },
};
export const WithDisabledState = {
    args: {
        children: "Disabled Button",
        disabled: true,
    },
};
export const WithWaitingState = {
    args: {
        children: "Waiting Button",
        waiting: true,
    },
};
export const WithAlignment = {
    render: ({ children, ...props }) => {
        return (_jsxs("div", { className: "flex items-center gap-tight", children: [_jsx(Button, { ...props, className: "w-48", leading: _jsx(IconAnnotationGroundTruth, {}), children: "Default" }), _jsx(Button, { ...props, className: "w-48", align: "left", leading: _jsx(IconAnnotationGroundTruth, {}), children: "Left" }), _jsx(Button, { ...props, className: "w-48", align: "center", leading: _jsx(IconAnnotationGroundTruth, {}), children: "Center" }), _jsx(Button, { ...props, className: "w-48", align: "right", leading: _jsx(IconAnnotationGroundTruth, {}), children: "Right" })] }));
    },
};
export const WithSize = {
    render: ({ children, ...props }) => {
        return (_jsxs("div", { className: "flex items-center gap-tight", children: [_jsx(Button, { ...props, size: "medium", className: "w-48", leading: _jsx(IconAnnotationGroundTruth, {}), children: "Medium" }), _jsx(Button, { ...props, size: "small", className: "w-48", leading: _jsx(IconAnnotationGroundTruth, {}), children: "Small" }), _jsx(Button, { ...props, size: "smaller", className: "w-48", leading: _jsx(IconAnnotationGroundTruth, {}), children: "Smaller" })] }));
    },
};
export const WithIcon = {
    render: ({ children, ...props }) => {
        return (_jsxs("div", { className: "flex gap-tight", children: [_jsx(Button, { ...props, className: "w-48", leading: _jsx(IconAnnotationGroundTruth, {}), children: "Leading" }), _jsx(Button, { ...props, className: "w-48", trailing: _jsx(IconAnnotationGroundTruth, {}), children: "Trailing" }), _jsx(Button, { ...props, className: "w-48", leading: _jsx(IconAnnotationGroundTruth, {}), trailing: _jsx(IconAnnotationGroundTruth, {}), children: "Both" })] }));
    },
};
export const WideButton = {
    args: {
        children: "Wide button",
        align: "default",
    },
    render: ({ children, ...props }) => {
        return (_jsx(Button, { ...props, className: "w-[250px]", leading: _jsx(IconAnnotationGroundTruth, {}), trailing: _jsx(IconAnnotationGroundTruth, {}), children: children }));
    },
};
export const WithComplexChildren = {
    args: {
        children: "Button with a",
        align: "default",
    },
    render: ({ children, ...props }) => {
        return (_jsxs(Button, { ...props, leading: _jsx(IconAnnotationGroundTruth, {}), trailing: _jsx(IconAnnotationGroundTruth, {}), children: [children, _jsx("span", { className: "max-h-6 px-tight rounded-4 bg-primary-surface-hover", children: "badge" })] }));
    },
};
export const WithExtra = {
    args: {
        children: "Button with an",
        align: "default",
    },
    render: ({ children, ...props }) => {
        return (_jsx(Button, { ...props, trailing: _jsxs(_Fragment, { children: [_jsx("span", { className: "max-h-6 px-tight rounded-4 bg-primary-surface-hover", children: "extra badge" }), _jsx(IconAnnotationGroundTruth, {})] }), children: children }));
    },
};
export const IconButton = {
    render: ({ children: _, ...props }) => {
        return (_jsxs("div", { className: "flex gap-4", children: [_jsx(Button, { ...props, children: _jsx(IconAnnotationGroundTruth, {}) }), _jsx(Button, { ...props, children: _jsx(IconCrossAlt, {}) })] }));
    },
};
export const StyledLink = {
    args: {
        children: "Link with button style",
    },
    render({ children, ...props }) {
        return (
        // biome-ignore lint: We don't need a real link here
        _jsx("a", { href: "#", className: buttonVariant({ ...props }), children: _jsx("span", { className: "flex-1 px-tight", children: children }) }));
    },
};
export const WithSecondaryAction = {
    args: {
        children: "Link with button style",
    },
    render({ children, ...props }) {
        return (
        // biome-ignore lint: We don't need a real link here
        _jsx(Button, { ...props, waiting: props.waiting ?? true, waitingClickable: true, onClick: () => alert("First action"), secondaryOnClick: () => alert("Second action"), children: _jsx("span", { className: "flex-1 px-tight", children: children }) }));
    },
};
export const WithTooltipAndDisabledState = {
    render: ({ children, ...props }) => {
        return (_jsx("div", { className: "flex items-center gap-tight", children: _jsx(Button, { ...props, className: "w-48", leading: _jsx(IconAnnotationGroundTruth, {}), disabled: true, tooltip: "Tooltip text", children: "With Tooltip" }) }));
    },
};
//# sourceMappingURL=button.stories.js.map