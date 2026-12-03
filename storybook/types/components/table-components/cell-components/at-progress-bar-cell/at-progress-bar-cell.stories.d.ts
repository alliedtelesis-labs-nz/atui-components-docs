declare const _default: {
    title: string;
};
export default _default;
export declare const Default: any;
/**
 * The licensing Usage column: a bar per redeemed license, paired with a
 * separate `Used / Avail` text column. Tier-B is at 100% and Tier-D is over
 * its limit, so both colour as at-risk.
 */
export declare const LicenseUsage: any;
/**
 * `thresholds` moves the warning/error breakpoints, and `label` replaces the
 * default percentage with custom text.
 */
export declare const CustomThresholdsAndLabel: any;
/**
 * `hideLabel` drops the trailing percentage where an adjacent column already
 * carries the numbers.
 */
export declare const BarOnly: any;
/**
 * `barWidth` fixes the bar's width so bars line up down the column, with a
 * short label of varying length beside each.
 */
export declare const FixedBarWidth: any;
/**
 * `steps` and `currentStep` split each bar into stages, as a device moves through
 * Stage, Reboot and Verify. `mapValueToType` colours the current step, so a
 * failure shows at the step it happened on.
 */
export declare const Steps: any;
