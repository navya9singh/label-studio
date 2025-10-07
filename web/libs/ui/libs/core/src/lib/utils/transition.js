/**
 * Performs a transition on an element
 */
export const aroundTransition = (element, { init, transition, onStart, beforeTransition, afterTransition }) => {
    return new Promise(async (resolve) => {
        init?.(element);
        const onTransitionStarted = () => {
            onStart?.(element);
        };
        const onTransitionEnded = async () => {
            await afterTransition?.(element);
            element.removeEventListener("transitionstart", onTransitionStarted);
            element.removeEventListener("transitionend", onTransitionEnded);
            element.removeEventListener("transitioncancel", onTransitionEnded);
            resolve();
        };
        if (element) {
            element.addEventListener("transitionstart", onTransitionStarted);
            element.addEventListener("transitionend", onTransitionEnded);
            element.addEventListener("transitioncancel", onTransitionEnded);
        }
        await beforeTransition?.(element);
        setTimeout(() => transition(element), 30);
    });
};
//# sourceMappingURL=transition.js.map