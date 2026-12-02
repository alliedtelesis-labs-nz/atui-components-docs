import en from "../translation/en.json";
import ja from "../translation/ja.json";
const bundledTranslations = { en, ja };
function getLocale(element) {
    const closestElement = element.closest('[lang]');
    return closestElement ? closestElement.lang : 'en';
}
export async function fetchTranslations(element) {
    return getElementTranslations(element);
}
/**
 * Synchronous translation lookup for the locale of the closest `[lang]`
 * ancestor. A component that loads its strings with this in a synchronous
 * `componentWillLoad()` renders without first waiting on a promise, as it
 * would with `fetchTranslations`.
 */
export function getElementTranslations(element) {
    return getTranslations(getLocale(element));
}
/**
 * Fills `{name}` placeholders in a translated string. Translations put the
 * placeholders where each language needs them, so callers must not build these
 * strings by concatenation.
 */
export function interpolate(template, values) {
    return template.replace(/\{(\w+)\}/g, (match, key) => key in values ? String(values[key]) : match);
}
/**
 * Synchronous translation lookup by locale string. Normalizes region subtags
 * (e.g. 'en-US' -> 'en') and falls back to English for unsupported locales.
 * Use this when there is no host element to derive the locale from.
 */
export function getTranslations(locale) {
    const base = (locale || 'en').split('-')[0];
    return bundledTranslations[base] ?? bundledTranslations['en'];
}
