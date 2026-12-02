import { EventEmitter } from '../../stencil-public-runtime';
import { AtSelectedTimeRangeExtended, AtTimePresets } from '../../models/at-time-range.models';
import { AtIDateRangeStrings, TimeRangeDisplay, AtTimeUnit, AtITimeWithUnit } from '../../types';
/**
 * @category Form Controls
 * @description A time range component for selecting time periods.
 */
export declare class AtTimeRangeComponent {
    /**
     * Selected time range.
     */
    selected_time_range: AtSelectedTimeRangeExtended;
    watchSelectedTimeRange(next: AtSelectedTimeRangeExtended): void;
    /**
     * Lower limit of the time range.
     */
    range_limit: number;
    /**
     * Define the presets for the relative time ranges. Presets longer than the
     * range limit or shorter than min_seconds are not shown.
     */
    presets: AtTimePresets[];
    /**
     * Shortest range, in seconds, that can be selected, whether relative or
     * absolute. When unset, a relative range must be at least 5 minutes and an
     * absolute range at least 1 minute.
     */
    min_seconds?: number;
    /**
     * Enable relative time selection.
     */
    enable_relative_time: boolean;
    /**
     * Custom error message to show when an invalid time is inputted.
     */
    custom_error_message: any;
    /**
     * Enable all time selection.
     */
    show_all_time: boolean;
    /**
     * Enable range limit setting. If set to false, use Jan 1, 1985 as the lower limit of time range, ignoring
     * the value of range limit.
     */
    enable_range_limit: boolean;
    translations: any;
    displayedTimeRange: AtSelectedTimeRangeExtended;
    defaultFromDate: Date;
    defaultToDate: Date;
    absoluteMaxDate: Date;
    previewedAt: number;
    private relativeTimeMenuEl;
    private absoluteTimeMenuEl;
    private absoluteTimeRangeEl;
    private absoluteTimeApplied;
    el: any;
    /**
     * Emits an event containing the selected time range when it changes
     */
    atuiTimeChange: EventEmitter<AtSelectedTimeRangeExtended>;
    private instanceId;
    units: AtTimeUnit[];
    componentWillLoad(): Promise<void>;
    private getLowerLimit;
    private getDefaultDateRange;
    private getCustomStartAndEndDate;
    private getShortUnitDisplay;
    private getRelativeMinSeconds;
    private getVisiblePresets;
    onChangeCustomTime(customTime: AtIDateRangeStrings): void;
    onChangeRelativeTime(time: AtITimeWithUnit | TimeRangeDisplay.ALL): void;
    private onAbsoluteMenuStateChange;
    private renderSelectedTimeDisplay;
    render(): any;
    private renderRelativeTimeButtonGroup;
    private renderPredefinedTimeButtonGroup;
    private renderRelativeTimeMenu;
    private renderAbsoluteTimeMenu;
}
