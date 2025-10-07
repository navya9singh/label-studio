import { Checkbox } from "./checkbox";
import { action } from "storybook/actions";
const meta = {
    component: Checkbox,
    title: "UI/Checkbox",
    argTypes: {
        checked: { control: "boolean" },
        indeterminate: { control: "boolean" },
        onChange: { action: "changed" },
        disabled: { control: "boolean" },
    },
};
export default meta;
export const Default = {
    args: {
        children: "Default Checkbox",
    },
};
export const Checked = {
    args: {
        children: "Checked Checkbox",
        checked: true,
    },
};
export const Unchecked = {
    args: {
        children: "Unchecked Checkbox",
        checked: false,
    },
};
export const Indeterminate = {
    args: {
        children: "Indeterminate Checkbox",
        indeterminate: true,
    },
};
export const Disabled = {
    args: {
        children: "Disabled Checkbox",
        disabled: true,
    },
};
export const WithoutLabel = {
    args: {},
};
export const WithCustomStyle = {
    args: {
        children: "Custom Style Checkbox",
        style: { backgroundColor: "lightblue", padding: "10px" },
    },
};
export const WithChangeHandler = {
    args: {
        children: "Checkbox with Change Handler",
        onChange: action("Checkbox changed"),
    },
};
//# sourceMappingURL=checkbox.stories.js.map