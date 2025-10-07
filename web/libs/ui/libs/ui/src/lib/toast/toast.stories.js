import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Toast, ToastType, ToastProvider, ToastViewport } from "./toast";
const ToastStory = (props) => {
    return (_jsxs(ToastProvider, { type: ToastType.info, children: [_jsx(Toast, { ...props, open: true }), _jsx("div", { className: "h-[140px] w-full flex items-center justify-center", children: _jsx(ToastViewport, {}) })] }));
};
const meta = {
    title: "UI/Toast",
    component: ToastStory,
    argTypes: {
        type: {
            control: {
                type: "select",
                options: ["info", "error", "warning"],
            },
        },
        children: {
            control: "text",
        },
        duration: {
            control: "number",
        },
    },
};
export default meta;
export const Info = {
    args: {
        type: ToastType.info,
        children: "This is an informational message.",
        duration: 3000,
    },
};
export const Error = {
    args: {
        type: ToastType.error,
        children: "Something went wrong.",
        duration: 3000,
    },
};
export const AlertError = {
    args: {
        type: ToastType.alertError,
        children: "This is an alertError toast.",
        duration: 3000,
    },
};
//# sourceMappingURL=toast.stories.js.map