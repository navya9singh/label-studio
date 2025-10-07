import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { createContext, useCallback, useContext, useState } from "react";
import * as ToastPrimitive from "@radix-ui/react-toast";
import styles from "./toast.module.scss";
import clsx from "clsx";
import { IconCross } from "../../assets/icons";
import { Button } from "../button/button";
import { cn } from "@humansignal/shad/utils";
export var ToastType;
(function (ToastType) {
    ToastType["info"] = "info";
    ToastType["error"] = "error";
    ToastType["alertError"] = "alertError";
})(ToastType || (ToastType = {}));
export const ToastViewport = ({ hotkey, label, ...props }) => {
    return (_jsx("div", { className: styles["toast-viewport"], ...props, children: _jsx(ToastPrimitive.Viewport, { hotkey: hotkey, label: label }) }));
};
export const Toast = ({ title, action, children, closeable = false, onClose, type = ToastType.info, ...props }) => {
    const closeHandler = useCallback((open) => {
        props.onOpenChange?.(open);
        if (!closeable)
            return;
        if (!open)
            onClose?.();
    }, [closeable, onClose, props.onOpenChange]);
    return (_jsx(ToastPrimitive.Root, { ...props, onOpenChange: closeHandler, children: _jsxs("div", { className: clsx(styles.toast, {
                [styles.toast_info]: type === ToastType.info,
                [styles.toast_error]: type === ToastType.error,
                [styles.toast_alertError]: type === ToastType.alertError,
            }), children: [title && (_jsx(ToastPrimitive.Title, { children: _jsx("div", { className: clsx(styles.toast__title), children: title }) })), _jsx(ToastPrimitive.Description, { children: _jsx("div", { className: clsx(styles.toast__content), children: children }) }), action, closeable && (_jsx(ToastPrimitive.Close, { asChild: true, children: _jsx("div", { className: clsx(styles.toast__close), "aria-label": "Close", children: _jsx("span", { "aria-hidden": true, children: _jsx(IconCross, {}) }) }) }))] }) }));
};
export const ToastAction = ({ children, onClose, altText, ...props }) => (_jsx(ToastPrimitive.Action, { altText: altText, asChild: true, className: "pointer-events-none", children: _jsx(Button, { look: "string", size: "small", className: cn(styles.toast__action, "pointer-events-all"), onClick: onClose, ...props, children: children }) }));
export const ToastContext = createContext(undefined);
export const useToast = () => {
    if (process.env.NODE_ENV === "test")
        return null;
    const context = useContext(ToastContext);
    // Avoid throwing error in test environment
    // Otherwise every test that uses useToast will throw an error and be forced to wrap the component in a ToastProvider even if it's not needed
    if (!context && process.env.NODE_ENV !== "test") {
        throw new Error("useToast must be used within a ToastProvider");
    }
    return context;
};
export const ToastProvider = ({ swipeDirection = "down", children, type, ...props }) => {
    const [toastMessage, setToastMessage] = useState();
    const defaultDuration = 2000;
    const duration = toastMessage?.duration ?? defaultDuration;
    const show = ({ message, type, duration = defaultDuration }) => {
        setToastMessage({ message, type });
        if (duration < 0)
            return;
        setTimeout(() => setToastMessage(null), duration);
    };
    const toastType = toastMessage?.type ?? type ?? ToastType.info;
    return (_jsx(ToastContext.Provider, { value: { show }, children: _jsxs(ToastPrimitive.Provider, { swipeDirection: swipeDirection, duration: duration, ...props, children: [_jsx(Toast, { className: clsx(styles.messageToast, {
                        [styles.messageToast_info]: toastType === ToastType.info,
                        [styles.messageToast_error]: toastType === ToastType.error,
                        [styles.messageToast_alertError]: toastType === ToastType.alertError,
                    }), open: !!toastMessage?.message, action: _jsx(ToastAction, { onClose: () => setToastMessage(null), altText: "x", children: _jsx(IconCross, {}) }), type: toastType, ...props, children: toastMessage?.message }), children] }) }));
};
//# sourceMappingURL=toast.js.map