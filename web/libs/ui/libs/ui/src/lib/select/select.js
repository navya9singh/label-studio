import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import React, { forwardRef, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, } from "@humansignal/shad/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@humansignal/shad/components/ui/popover";
import { Checkbox, Label } from "@humansignal/ui";
import { isDefined } from "@humansignal/core/lib/utils/helpers";
import { IconChevron, IconChevronDown } from "@humansignal/icons";
import clsx from "clsx";
import styles from "./select.module.scss";
import { cnm } from "../../utils/utils";
import { VariableSizeList } from "react-window";
import InfiniteLoader from "react-window-infinite-loader";
const VARIABLE_LIST_ITEM_HEIGHT = 40;
const VARIABLE_LIST_COUNT_RENDERED = 5;
const VARIABLE_LIST_PAGE_SIZE = 20;
/*
 * This file defines a custom Select component for the Design System, which uses a fully custom UI for
 * dropdowns and options.
 *
 * Despite being fully customized, there needs to be a native HTML <select> element in this component for
 * the following reasons:
 *
 * 1. Form Compatibility & Accessibility:
 *    - Ensures selected value(s) are included in standard HTML form submissions via the 'name' attribute.
 *    - Improves compatibility with non-React systems and libraries that expect real form fields.
 *    - Aids accessibility: screen readers and assistive technologies can interact with native form
 *      elements more reliably.
 *
 * 2. Browser Autofill and Validation:
 *    - Allows browsers to recognize, autofill, and validate the field as a standard form element.
 *
 * 3. Preventing React Warnings:
 *    - Prevents React from warning about uncontrolled to controlled component transitions by keeping the
 *      <select> controlled.
 *
 * 4. Hidden Input for Value Sync:
 *    - The <select> is visually hidden but kept in sync with the custom UI, ensuring the value is always
 *      available in the DOM for form libraries, browser extensions, or other integrations.
 *
 * 5. Multiple Selection Support:
 *    - When 'multiple' is true, the <select> can represent multiple selected values, which is the
 *      standard way to submit multiple selections in a form.
 *
 * In summary, the native <select> acts as a bridge between the custom UI and the expectations of the
 * broader web platform, ensuring seamless integration with forms, browser features, and accessibility
 * tools.
 */
export const Select = forwardRef(({ label, description, options = [], validate, required, skip, labelProps, defaultValue, searchable, searchPlaceholder, value: externalValue, disabled = false, multiple = false, isInline = false, isLoading = false, triggerProps, triggerClassName, contentClassName, size, searchFilter, onSearch, selectedValueRenderer, selectFirstIfEmpty, renderSelected, isVirtualList = false, loadMore, pageSize = VARIABLE_LIST_PAGE_SIZE, page = 1, itemCount, ...props }, _ref) => {
    const ref = _ref ?? useRef();
    const triggerRef = useRef();
    const [query, setQuery] = useState("");
    const valueRef = useRef();
    let initialValue = defaultValue?.value ?? defaultValue ?? externalValue?.value ?? externalValue;
    if (selectFirstIfEmpty && !initialValue) {
        initialValue = options?.[0]?.value ?? options?.[0];
    }
    if (multiple) {
        initialValue = initialValue ? (Array.isArray(initialValue) ? (initialValue ?? []) : [initialValue]) : [];
    }
    else if (Array.isArray(initialValue)) {
        initialValue = initialValue[0];
    }
    const [isOpen, setIsOpen] = useState(false);
    const [value, setValue] = useState(initialValue);
    valueRef.current = value;
    useEffect(() => {
        if (!isDefined(externalValue))
            return;
        let val = externalValue?.value ?? externalValue;
        if (multiple && !Array.isArray(val)) {
            val = [val];
        }
        else if (!multiple && Array.isArray(val)) {
            val = val[0];
        }
        valueRef.current = val;
        setValue(val);
    }, [externalValue, multiple]);
    useEffect(() => {
        if (valueRef.current || !selectFirstIfEmpty || !options?.[0])
            return;
        const val = options?.[0]?.value ?? options?.[0];
        valueRef.current = val;
        setValue(val);
    }, [selectFirstIfEmpty, options, multiple]);
    useEffect(() => {
        if (!isOpen)
            setQuery("");
    }, [isOpen]);
    const _onChange = useCallback((val, isSelected) => {
        if (disabled)
            return;
        if (multiple) {
            valueRef.current = isSelected
                ? [...(valueRef.current ?? []).filter((v) => v !== val)]
                : [...(valueRef.current ?? []), val];
            setValue(valueRef.current);
        }
        else {
            valueRef.current = val;
            setValue(val);
        }
        !multiple && setIsOpen(false);
        props?.onChange?.(valueRef.current);
        setTimeout(() => {
            const changeEvent = new Event("change", {
                bubbles: true,
                target: { ...ref?.current, value: valueRef.current },
                currentTarget: { ...ref?.current, value: valueRef.current },
            });
            ref?.current?.dispatchEvent?.(changeEvent);
        }, 0);
    }, [props?.onChange, multiple, disabled]);
    const flatOptions = useMemo(() => {
        return options.flatMap((option) => option?.children ?? option);
    }, [options]);
    const _options = useMemo(() => {
        if (!searchable || !query.trim())
            return options;
        const filterHandler = (option, queryString) => {
            const value = option?.value ?? option;
            const label = option?.label ?? option?.value ?? option;
            return (label?.toString()?.toLowerCase().includes(queryString.toLowerCase()) ||
                value?.toString()?.toLowerCase().includes(queryString.toLowerCase()));
        };
        return flatOptions.filter((option) => (searchFilter ?? filterHandler)(option, query));
    }, [options, flatOptions, searchable, query, searchFilter]);
    const isSelected = useCallback((val) => {
        if (multiple) {
            return value.includes(val?.value ?? val);
        }
        return (value?.value ?? value) === (val?.value ?? val);
    }, [value, multiple]);
    const selectedOptions = useMemo(() => {
        const allSelected = flatOptions.filter((option) => isSelected(option));
        const uniqueSelected = new Map();
        allSelected.forEach((option) => {
            const optionValue = option?.value ?? option;
            if (!uniqueSelected.has(optionValue)) {
                uniqueSelected.set(optionValue, option);
            }
        });
        return Array.from(uniqueSelected.values());
    }, [flatOptions, isSelected, value, multiple]);
    const onSearchInputHandler = useCallback((e) => {
        const val = e.target.value;
        setQuery(val);
        onSearch?.(val);
    }, [setQuery, onSearch]);
    useEffect(() => {
        if (selectedOptions.length > 0 || !isDefined(defaultValue))
            return;
        valueRef.current = defaultValue;
        setValue(defaultValue);
    }, [selectedOptions, defaultValue]);
    const displayValue = useMemo(() => {
        return (_jsx(_Fragment, { children: selectedOptions?.length ? (_jsx(_Fragment, { children: selectedOptions?.map((option, index) => {
                    if (selectedValueRenderer) {
                        return (_jsx(React.Fragment, { children: selectedValueRenderer(option) }, `${option?.value}_${index}`));
                    }
                    const optionValue = option?.value ?? option;
                    return (_jsx("span", { className: "truncate only:w-full", children: option?.label ?? optionValue }, `${optionValue}_${index}`));
                }) })) : (_jsx("span", { className: "truncate w-full", children: props?.placeholder ?? "" })) }));
    }, [selectedOptions, props?.placeholder, selectedValueRenderer]);
    const renderedOptions = useMemo(() => {
        return _options.map((option, index) => {
            const optionValue = option?.value ?? option;
            const label = option?.label ?? optionValue;
            const children = option?.children;
            const isIndeterminate = multiple && children?.some((child) => isSelected(child));
            const isOptionSelected = multiple && children ? children?.every((child) => isSelected(child)) : isSelected(optionValue);
            if (children) {
                return (_jsxs(CommandGroup, { children: [multiple ? (_jsx(Option, { multiple: multiple, label: label, isIndeterminate: !isOptionSelected && isIndeterminate, isOptionSelected: isOptionSelected, onSelect: () => {
                                children.forEach((child) => {
                                    const childVal = child?.value ?? child;
                                    isOptionSelected ? _onChange(childVal, true) : _onChange(childVal, false);
                                });
                            } })) : (_jsx("div", { className: "pl-3 font-bold text-neutral-content-subtler pt-2", children: label })), _jsx("div", { className: "pl-2", children: children.map((item, i) => {
                                const val = item?.value ?? item;
                                const lab = item?.label ?? val;
                                const isChildOptionSelected = isSelected(val);
                                return (_jsx(Option, { value: val, label: lab, isOptionSelected: isChildOptionSelected, disabled: item?.disabled, style: item?.style, multiple: multiple, onSelect: () => {
                                        _onChange(val, isChildOptionSelected);
                                    } }, `${val}_${i}`));
                            }) })] }, index));
            }
            return (_jsx(Option, { value: optionValue, label: label, isOptionSelected: isOptionSelected, disabled: option?.disabled, style: option?.style, multiple: multiple, onSelect: () => {
                    _onChange(optionValue, isOptionSelected);
                } }, `${optionValue}_${index}`));
        });
    }, [_options, multiple, isSelected, _onChange]);
    const combobox = (_jsxs(Popover, { open: isOpen, onOpenChange: setIsOpen, children: [_jsx(PopoverTrigger, { asChild: true, disabled: disabled, children: _jsxs("button", { variant: "outline", "aria-expanded": isOpen, className: cnm(triggerClassName ?? "", styles.selectTrigger, {
                        [styles.isInline]: isInline,
                        [styles.isOpen]: isOpen,
                        [styles.isDisabled]: disabled,
                        [styles.sizeSmall]: size === "small",
                        [styles.sizeMedium]: size === "medium",
                        [styles.sizeLarge]: size === "large",
                    }), type: "button", "data-testid": props?.dataTestid ??
                        `select-trigger${props?.name ? `-${props?.name?.replace?.(/\s/g, "-")}` : ""}${value ? `-${value}` : ""}`, ref: triggerRef, "data-name": props?.name, "data-value": value ?? "", ...triggerProps, children: [_jsx("span", { className: "flex flex-1 text-left gap-2 max-w-full w-[calc(100%-1rem-0.5rem)]", "data-testid": "select-display-value", children: renderSelected ? renderSelected?.(selectedOptions, props?.placeholder) : displayValue }), isOpen ? (_jsx(IconChevron, { className: "h-4 w-4 shrink-0 opacity-50 pointer-events-none" })) : (_jsx(IconChevronDown, { className: "h-4 w-4 shrink-0 opacity-50 pointer-events-none" }))] }) }), _jsx(PopoverContent, { align: "start", "data-testid": "select-popup", className: contentClassName, children: isLoading ? (_jsx("span", { className: styles.selectLoading, tabIndex: -1, children: "Loading..." })) : (_jsxs(Command, { shouldFilter: false, children: [searchable && (_jsx(CommandInput, { placeholder: searchPlaceholder ?? "Search", onChangeCapture: onSearchInputHandler, "data-testid": "select-search-field", autoFocus: true })), _jsxs(CommandList, { label: "Select an option", className: searchable ? "shadow-inner shadow-neutral-surface-inset border-t border-neutral-border shadow-" : "", children: [_jsx(CommandEmpty, { children: searchable ? "No results found." : "" }), _jsxs(CommandGroup, { children: [props.header ? props.header : null, isVirtualList ? (_jsx(InfiniteLoader, { itemCount: itemCount ?? renderedOptions.length, loadMoreItems: () => loadMore?.(), isItemLoaded: (index) => index < renderedOptions.length, threshold: pageSize, minimumBatchSize: pageSize / 2, children: ({ onItemsRendered, ref: infiniteLoaderRef, }) => {
                                                return (_jsx(VariableSizeList, { itemData: renderedOptions, itemSize: () => VARIABLE_LIST_ITEM_HEIGHT, itemCount: renderedOptions.length, height: 5 * VARIABLE_LIST_ITEM_HEIGHT, 
                                                    // width={VARIABLE_LIST_WIDTH}
                                                    onItemsRendered: onItemsRendered, ref: infiniteLoaderRef, overscanCount: 1, children: ({ index, style }) => {
                                                        return _jsx("div", { style: style, children: renderedOptions[index] });
                                                    } }));
                                            } })) : (renderedOptions)] })] })] })) }), _jsx("select", { name: props?.name, value: selectedOptions.join(",") ?? "", ref: ref, disabled: disabled, className: styles.valueInput, onChange: () => { }, children: selectedOptions?.map((option, index) => (_jsx("option", { value: option?.value ?? option }, `${option?.value}_${index}`))) })] }));
    if (label) {
        return (_jsx(Label, { required: required, description: description, text: label, ...labelProps, children: combobox }));
    }
    return combobox;
});
const Option = ({ value, label, isOptionSelected, isIndeterminate, disabled, style, onSelect, multiple, className, }) => {
    const keyDownHandler = useCallback((e) => {
        if (["Enter", " "].includes(e.key)) {
            e.preventDefault();
            e.stopPropagation();
            onSelect?.(value);
        }
        if (e.key === "ArrowDown") {
            e.preventDefault();
            e.stopPropagation();
            const nextElement = e.currentTarget.nextElementSibling;
            if (nextElement) {
                nextElement.focus();
            }
        }
        if (e.key === "ArrowUp") {
            e.preventDefault();
            e.stopPropagation();
            const prevElement = e.currentTarget.previousElementSibling;
            if (prevElement) {
                prevElement.focus();
            }
        }
    }, [onSelect, value]);
    return (_jsx(CommandItem, { value: value, onSelect: onSelect, disabled: disabled, ...(style ? { style } : {}), "data-value": value, "data-selected": isOptionSelected, "data-testid": `select-option-${value}`, tabIndex: disabled ? -1 : 0, onKeyDown: keyDownHandler, className: clsx(className, [
            "rounded-4",
            "text-neutral-content-subtle",
            "overflow-hidden",
            "p-1",
            "outline-none",
            "group",
            "duration-150 ease-out",
        ], [
            "data-[disabled=true]:opacity-50",
            "data-[disabled=true]:cursor-not-allowed",
            "data-[disabled=true]:bg-transparent",
        ]), children: _jsxs("div", { className: clsx([
                "flex",
                "gap-2",
                "w-full",
                multiple ? "pl-2 pr-4" : "px-4",
                "py-1",
                "hover:bg-primary-emphasis-subtle",
                "hover:cursor-pointer",
                "group-focus-within:bg-primary-emphasis-subtle",
                "rounded-4",
                "hover:data-[disabled=true]:bg-transparent",
                "hover:data-[disabled=true]:cursor-not-allowed",
                "duration-150 ease-out",
            ], !multiple && isOptionSelected && ["bg-primary-emphasis"]), "data-disabled": disabled, children: [multiple && _jsx(Checkbox, { tabIndex: -1, checked: isOptionSelected, indeterminate: isIndeterminate, readOnly: true }), _jsx("div", { "data-testid": "select-option-label", className: "w-full min-w-0 truncate", children: label })] }) }));
};
Select.displayName = "Select";
//# sourceMappingURL=select.js.map