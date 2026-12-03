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
     * Type of the progress bar, which determines its color.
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
    render(): any;
}
