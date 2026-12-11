'use strict';

/**
 * Focus styling for read-only form controls.
 *
 * A read-only control stays focusable, so keyboard and screen-reader users can
 * reach its value (docs/ux-patterns/forms.md § 9.5(d)). It must not look
 * editable, though (docs/ux-patterns/permissions-ux.md § 1: no interactive
 * affordances). So a click must not draw the editing focus ring, while Tab
 * still must (WCAG 2.4.7).
 *
 * CSS alone cannot tell those apart: browsers match `:focus-visible` on every
 * text input, read-only or not, including on a mouse click. Instead,
 * `markPointerFocus` marks the control with `data-pointer-focus` when a pointer
 * presses it, and removes the mark on blur, or on release when the press did
 * not focus the control. `READONLY_FOCUS_CLASSES` hides the ring while the mark
 * is present. Keyboard focus never sets the mark.
 */
/**
 * Classes for a read-only control's `readonly: true` variant. They work whether
 * the classes sit on the focusable element itself or on a wrapper around it.
 */
const READONLY_FOCUS_CLASSES = '!cursor-default [&_input]:!cursor-default [&:is([data-pointer-focus],:has([data-pointer-focus]))]:!ring-0';
const POINTER_FOCUS_ATTRIBUTE = 'data-pointer-focus';
/**
 * `onPointerDown` handler for a read-only control's focusable element. It marks
 * the element as pointer-focused until the element next loses focus.
 */
function markPointerFocus(event) {
    const element = event.currentTarget;
    if (element.hasAttribute(POINTER_FOCUS_ATTRIBUTE)) {
        return;
    }
    element.setAttribute(POINTER_FOCUS_ATTRIBUTE, '');
    const clearMark = () => element.removeAttribute(POINTER_FOCUS_ATTRIBUTE);
    element.addEventListener('blur', clearMark, { once: true });
    const pressEnded = new AbortController();
    const clearMarkUnlessFocused = () => {
        pressEnded.abort();
        if (!element.matches(':focus-within')) {
            clearMark();
        }
    };
    for (const type of ['pointerup', 'pointercancel']) {
        element.ownerDocument.addEventListener(type, clearMarkUnlessFocused, {
            capture: true,
            signal: pressEnded.signal,
        });
    }
}

exports.READONLY_FOCUS_CLASSES = READONLY_FOCUS_CLASSES;
exports.markPointerFocus = markPointerFocus;
