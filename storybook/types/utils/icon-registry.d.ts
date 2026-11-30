export declare const ICON_REGISTERED_EVENT = "atuiIconRegistered";
export declare function getIcon(name: string): any;
/**
 * Apps fill `window.__atIconRegistry` with plain `Map.set` calls, so an icon
 * registered after an `at-icon` rendered would otherwise never reach it.
 */
export declare function announceIconRegistrations(): void;
