import { EventEmitter } from '../../../stencil-public-runtime';
import { AtIDateRangeStrings } from '../../../types';
export declare class AtCustomTimeRangeComponent {
    /**
     * Whether time selection is enabled in addition to date selection
     */
    can_set_time: boolean;
    /**
     * Shortest range, in seconds, that can be applied
     */
    min_seconds: number;
    /**
     * Minimum selectable date
     */
    min_date: Date;
    validateMinDate(newValue: Date, oldValue: Date): void;
    /**
     * Maximum selectable date
     */
    max_date: Date;
    validateMaxDate(newValue: Date, oldValue: Date): void;
    /**
     * Default value for the from date
     */
    default_from_date: Date;
    validateDefaultFromDate(newValue: Date, oldValue: Date): void;
    /**
     * Default value for the to date
     */
    default_to_date: Date;
    validateDefaultToDate(newValue: Date | null, oldValue: Date | null): void;
    /**
     * Current value of the from date
     */
    from_date_value: Date;
    validateFromDateValue(newValue: Date | null, oldValue: Date | null): void;
    /**
     * Current value of the to date
     */
    to_date_value: Date;
    validateToDateValue(newValue: Date | null, oldValue: Date | null): void;
    /**
     * Whether to lock the end date to the current time
     */
    lock_end_date_to_now: boolean;
    isFromMinDay: boolean;
    isToMaxDay: boolean;
    isFromMaxDay: boolean;
    isToMinDay: boolean;
    toDate: string;
    toTime: string;
    fromDate: string;
    fromTime: string;
    translations: any;
    setDateNowSwitch: HTMLAtToggleSwitchElement;
    el: any;
    private hasSavedInitial;
    private initialFromDate;
    private initialToDate;
    private initialLockEndDateToNow;
    componentWillLoad(): Promise<void>;
    componentWillRender(): void;
    private savedInitialState;
    clearSelection(): void;
    private floorToMinute;
    private getCustomToDateTime;
    private getCustomFromDateTime;
    private updateMinMaxFlags;
    protected setDateNow(): void;
    private setToDateAndTime;
    private setFromDateAndTime;
    get fromTimeMin(): string | undefined;
    get fromTimeMax(): string | undefined;
    get isFromDateAfterToDate(): boolean;
    get isRangeTooShort(): boolean;
    private formatDay;
    private isDayOutsideBounds;
    private isTimeOutsideBounds;
    get isFromOutsideBounds(): boolean;
    get isToOutsideBounds(): boolean;
    get isRangeInvalid(): boolean;
    private get timeRequiredText();
    get toTimeMin(): string | undefined;
    get toTimeMax(): string | undefined;
    /**
     * Emitted when the user cancels the time range selection
     */
    atuiCancel: EventEmitter<null>;
    /**
     * Emitted when the user submits the time range selection
     */
    atuiSubmit: EventEmitter<AtIDateRangeStrings>;
    /**
     * Restores the from/to/lock_end_date_to_now fields to the last applied values,
     * or the initial defaults if no changes have been applied.
     */
    resetForm(): Promise<void>;
    handleCancel(): void;
    handleSubmit(): void;
    render(): any;
}
