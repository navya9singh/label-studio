import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { IconUpload } from "../../assets/icons";
import clsx from "clsx";
import styles from "./InputFile.module.scss";
import { forwardRef, useCallback, useRef } from "react";
export const InputFile = forwardRef(({ name, className, text, onChange, ...props }, ref) => {
    if (!ref) {
        ref = useRef();
    }
    const interactiveKeys = ["Space", " "];
    const wrapperKeyDownHandler = useCallback((e) => {
        if (interactiveKeys.includes(e.key)) {
            e.preventDefault();
            ref.current.click();
        }
    }, [ref]);
    return (_jsxs("label", { className: clsx(styles.inputWrapper, className), onKeyDown: wrapperKeyDownHandler, children: [_jsxs("span", { className: styles.labelContent, children: [_jsx(IconUpload, { className: styles.icon }), " ", text ?? _jsx(_Fragment, { children: "Upload Image" })] }), _jsx("input", { ref: ref, type: "file", className: clsx("file-input", styles.input), name: name, ...props, onChange: onChange })] }));
});
//# sourceMappingURL=InputFile.js.map