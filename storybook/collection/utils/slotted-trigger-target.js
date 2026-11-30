const FOCUSABLE_SELECTOR = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
const SELF_TARGET_SELECTOR = `at-button, [role]:not([role="presentation"]):not([role="none"]), ${FOCUSABLE_SELECTOR}`;
const TRIGGER_SLOT_BY_TAG = {
    'AT-TOOLTIP': 'tooltip-trigger',
    'AT-MENU': 'menu-trigger',
};
export function findSlottedTrigger(host, slotName) {
    const hostTag = host.tagName.toLowerCase();
    return (Array.from(host.querySelectorAll(`[slot="${slotName}"]`)).find((el) => el.parentElement?.closest(hostTag) === host) ?? null);
}
export function resolveTriggerTarget(slotted) {
    if (!slotted)
        return null;
    const nestedSlot = TRIGGER_SLOT_BY_TAG[slotted.tagName];
    if (nestedSlot) {
        if (slotted.hasAttribute('trigger_id'))
            return null;
        return resolveTriggerTarget(findSlottedTrigger(slotted, nestedSlot));
    }
    if (slotted.matches(SELF_TARGET_SELECTOR))
        return slotted;
    return (slotted.querySelector('[aria-haspopup]') ??
        slotted.querySelector(`at-button, ${FOCUSABLE_SELECTOR}`));
}
export function addIdRef(el, attribute, id) {
    const ids = (el.getAttribute(attribute) ?? '').split(/\s+/).filter(Boolean);
    if (!ids.includes(id)) {
        el.setAttribute(attribute, [...ids, id].join(' '));
    }
}
export function removeIdRef(el, attribute, id) {
    const ids = (el.getAttribute(attribute) ?? '')
        .split(/\s+/)
        .filter((token) => token && token !== id);
    if (ids.length) {
        el.setAttribute(attribute, ids.join(' '));
    }
    else {
        el.removeAttribute(attribute);
    }
}
