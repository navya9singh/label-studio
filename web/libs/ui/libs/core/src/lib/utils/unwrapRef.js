export function unwrapRef(ref) {
    if (!ref)
        return null;
    if ("current" in ref) {
        return ref.current;
    }
    return null;
}
export function setRef(ref, value) {
    if (ref === null) {
        return;
    }
    if (ref instanceof Function) {
        ref(value);
    }
    if ("current" in ref) {
        ref.current = value;
    }
}
//# sourceMappingURL=unwrapRef.js.map