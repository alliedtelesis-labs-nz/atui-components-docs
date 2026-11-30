export const ICON_REGISTERED_EVENT = 'atuiIconRegistered';
const announcesRegistrations = Symbol('announcesRegistrations');
export function getIcon(name) {
    return window.__atIconRegistry?.get(name);
}
/**
 * Apps fill `window.__atIconRegistry` with plain `Map.set` calls, so an icon
 * registered after an `at-icon` rendered would otherwise never reach it.
 */
export function announceIconRegistrations() {
    const host = window;
    host.__atIconRegistry ??= new Map();
    const registry = host.__atIconRegistry;
    if (registry[announcesRegistrations]) {
        return;
    }
    const set = registry.set.bind(registry);
    registry.set = (name, icon) => {
        set(name, icon);
        window.dispatchEvent(new CustomEvent(ICON_REGISTERED_EVENT, { detail: name }));
        return registry;
    };
    registry[announcesRegistrations] = true;
}
