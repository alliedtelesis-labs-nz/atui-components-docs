export const ICON_REGISTERED_EVENT = 'atuiIconRegistered';
const announcesRegistrations = Symbol.for('atuiAnnouncesIconRegistrations');
export function getIcon(name) {
    return window.__atIconRegistry?.get(name);
}
function announceRegistration(name) {
    window.dispatchEvent(new CustomEvent(ICON_REGISTERED_EVENT, { detail: name }));
}
function patchSet(registry) {
    if (registry[announcesRegistrations])
        return;
    const set = registry.set.bind(registry);
    registry.set = (name, icon) => {
        set(name, icon);
        announceRegistration(name);
        return registry;
    };
    registry[announcesRegistrations] = true;
}
/**
 * Apps fill `window.__atIconRegistry` with plain `Map.set` calls, or assign a
 * new Map, so an icon registered after an `at-icon` rendered would otherwise
 * never reach it.
 */
export function announceIconRegistrations() {
    const host = window;
    host.__atIconRegistry ??= new Map();
    const descriptor = Object.getOwnPropertyDescriptor(host, '__atIconRegistry');
    if (descriptor?.get?.[announcesRegistrations])
        return;
    let registry = host.__atIconRegistry;
    if (registry instanceof Map)
        patchSet(registry);
    if (!descriptor?.configurable)
        return;
    const get = () => registry;
    get[announcesRegistrations] = true;
    Object.defineProperty(host, '__atIconRegistry', {
        configurable: true,
        enumerable: true,
        get,
        set(next) {
            registry = next;
            if (next instanceof Map) {
                patchSet(next);
                next.forEach((_icon, name) => announceRegistration(name));
            }
        },
    });
}
