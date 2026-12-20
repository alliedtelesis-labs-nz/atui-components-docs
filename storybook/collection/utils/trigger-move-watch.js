const MOVE_TOLERANCE_PX = 2;
// Positions are measured against the nearest open popover or dialog, so a
// trigger follows when its whole container moves (a filter menu growing, a
// side panel sliding in) and closes when it moves inside that container.
function measure(trigger) {
    const container = trigger.parentElement?.closest(':popover-open, dialog[open]') ?? null;
    const rect = trigger.getBoundingClientRect();
    const containerRect = container?.getBoundingClientRect();
    return {
        container,
        left: rect.left - (containerRect?.left ?? 0),
        top: rect.top - (containerRect?.top ?? 0),
        width: rect.width,
        height: rect.height,
    };
}
const differs = (a, b) => Math.abs(a - b) > MOVE_TOLERANCE_PX;
export function watchTriggerMove(trigger, { followsScroll }) {
    let origin = measure(trigger);
    let viewportChanged = false;
    const markViewportChanged = () => {
        viewportChanged = true;
    };
    const markScrollAroundTrigger = (event) => {
        const target = event.target;
        if (target === document ||
            (target instanceof Node && target.contains(trigger))) {
            viewportChanged = true;
        }
    };
    if (followsScroll) {
        document.addEventListener('scroll', markScrollAroundTrigger, {
            capture: true,
            passive: true,
        });
        window.addEventListener('resize', markViewportChanged, {
            passive: true,
        });
    }
    return {
        hasMoved() {
            const current = measure(trigger);
            const moved = differs(current.left, origin.left) ||
                differs(current.top, origin.top);
            const resized = differs(current.width, origin.width) ||
                differs(current.height, origin.height);
            const isFollowing = viewportChanged ||
                resized ||
                current.container !== origin.container;
            viewportChanged = false;
            if (isFollowing) {
                origin = current;
                return false;
            }
            return moved;
        },
        dispose() {
            document.removeEventListener('scroll', markScrollAroundTrigger, {
                capture: true,
            });
            window.removeEventListener('resize', markViewportChanged);
        },
    };
}
