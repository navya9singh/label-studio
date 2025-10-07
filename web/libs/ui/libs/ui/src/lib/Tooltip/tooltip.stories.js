import { jsx as _jsx } from "react/jsx-runtime";
import { Tooltip } from "./Tooltip";
import { Button } from "../button/button";
const meta = {
    component: Tooltip,
    title: "UI/Tooltip",
    argTypes: {
        disabled: { control: "boolean" },
    },
};
export default meta;
export const Primary = {
    render: ({ children, ...props }) => {
        return (_jsx("div", { className: "flex items-center gap-tight", children: _jsx(Tooltip, { ...props, title: "Example of a tooltip", children: _jsx(Button, { children: "hover over me" }) }) }));
    },
};
export const WithLongText = {
    render: ({ children, ...props }) => {
        return (_jsx("div", { className: "flex items-center gap-tight", children: _jsx(Tooltip, { ...props, title: "This is a tooltip with a very looooong long long text that goes past the size.", children: _jsx(Button, { children: "hover over me" }) }) }));
    },
};
export const WithLongTextString = {
    render: ({ children, ...props }) => {
        return (_jsx("div", { className: "flex items-center gap-tight", children: _jsx(Tooltip, { ...props, title: "Thisisatooltipwithaverylooooonglonglongtextthatgoespastthesize.", children: _jsx(Button, { children: "hover over me" }) }) }));
    },
};
export const Interactive = {
    render: ({ children, ...props }) => {
        return (_jsx("div", { className: "flex items-center gap-tight", children: _jsx(Tooltip, { ...props, title: _jsx("div", { children: _jsx("button", { type: "button", onClick: () => alert("hello there"), children: "click me" }) }), interactive: true, children: _jsx(Button, { children: "hover over me" }) }) }));
    },
};
export const WithDisabledButton = {
    render: ({ children, ...props }) => {
        return (_jsx("div", { className: "flex items-center gap-tight", children: _jsx(Tooltip, { ...props, title: "This button is disabled for the reason that it is disabled", children: _jsx(Button, { disabled: true, children: "hover over me" }) }) }));
    },
};
export const WithDisabledInput = {
    render: ({ children, ...props }) => {
        return (_jsx("div", { className: "flex items-center gap-tight", children: _jsx(Tooltip, { ...props, title: "This input is disabled for the reason that it is disabled", children: _jsx("input", { type: "text", disabled: true, className: "border p-2" }) }) }));
    },
};
//# sourceMappingURL=tooltip.stories.js.map