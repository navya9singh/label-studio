import { jsx as _jsx } from "react/jsx-runtime";
import { UnControlled as CodeMirrorUnControlled, Controlled as CodeMirrorControlled, } from "react-codemirror2";
import "codemirror/mode/javascript/javascript";
import "codemirror/mode/xml/xml";
import "codemirror/addon/hint/show-hint";
import "./config-hint";
import "codemirror/lib/codemirror.css";
import "codemirror/addon/hint/show-hint.css";
import styles from "./code-editor.module.scss";
import { cn } from "@humansignal/shad/utils";
import { forwardRef } from "react";
export const CodeEditor = forwardRef((props, ref) => {
    const { border = false, controlled = false, ...restProps } = props;
    return (_jsx("div", { className: cn(styles.codeEditor, {
            [styles.border]: border,
        }), children: controlled ? (_jsx(CodeMirrorControlled, { ref: ref, ...restProps })) : (_jsx(CodeMirrorUnControlled, { ref: ref, ...restProps })) }));
});
export default CodeEditor;
//# sourceMappingURL=code-editor.js.map