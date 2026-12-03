export type AtProgressBarType = 'info' | 'success' | 'warning' | 'error';
export type AtProgressBarSize = 'sm' | 'lg';
export type AtProgressBarStatus = 'good' | 'warning' | 'bad' | 'unreachable';
/**
 * @category Data Visualization
 * @description A progress bar component for displaying percentage values or progress loading, with customizable colors and sizes.
 * @slot label-before - Placed before the progress bar to add custom label content.
 * @slot label-after - Placed after the progress bar to add custom label content.
 */
export declare class AtProgressBar {
    /**
     * Percentage value of the progress bar.
     */
    percentage: number;
    /**
     * Mode of the progress bar, either determinate or indeterminate (loading).
     */
    mode?: 'determinate' | 'indeterminate';
    /**
     * Type of the progress bar, which determines its color. `success`, and every completed step,
     * fills in the muted success green, lighter than the success accent, so
     * finished work recedes behind warnings and errors. That green is low contrast against the
     * track, so pair the bar with a label that states the outcome.
     */
    type?: AtProgressBarType;
    /**
     * Health state to colour the bar by, from the alert chart palette shared with
     * `at-health-dot` and the charts. Takes precedence over `type`. Use it where the
     * bar sits beside other health indicators, so they all show the same colour.
     */
    status?: AtProgressBarStatus;
    /**
     * Height of the progress bar
     */
    size?: AtProgressBarSize;
    /**
     * Accessible name for the progress bar, e.g. "Firmware upload". Required unless content in
     * the `label-before` slot names it, since a progressbar without a name is announced only as
     * a number. Takes precedence over the slotted label.
     */
    aria_label?: string;
    /**
     * Splits the bar into this many equal steps, for work that moves through named stages
     * (for example Stage, Reboot, Verify). Leave unset, or below 2, for a continuous bar driven
     * by `percentage`. Ignored in indeterminate mode.
     */
    steps?: number;
    /**
     * The step in progress, or the step the work ended on, counted from 1. Earlier steps fill
     * in the success colour, this step fills in the `status` colour when set and the `type`
     * colour otherwise, and later steps stay empty.
     * 0 leaves every step empty. Only read when `steps` is set.
     */
    current_step: number;
    el: HTMLElement;
    private progressBarId;
    private labelledBy?;
    componentWillRender(): void;
    private slottedLabelId;
    private get clamped();
    get statusBarClass(): string;
    get segments(): string;
    renderIndeterminate(): any;
    renderDeterminate(): any;
    private get stepCount();
    private get clampedStep();
    private stepState;
    private stepFill;
    renderSteps(): any;
    render(): any;
}
