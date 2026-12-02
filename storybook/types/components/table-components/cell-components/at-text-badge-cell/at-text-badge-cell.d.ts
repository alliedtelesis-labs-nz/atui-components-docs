import { ICellRendererComp, ICellRendererParams } from 'ag-grid-community';
import type { IClickCell, ITooltipCell } from '../../../../types';
import type { AtBadgeType } from '../../../at-badge/at-badge';
export interface AtITextBadgeCellData {
    text: string;
    badgeText: string;
    tooltip?: string;
}
export interface AtITextBadgeCellParams extends ICellRendererParams, ITooltipCell, Pick<IClickCell, 'click'> {
    text?: (data: any) => string;
    badgeText?: (data: any) => string;
    badgeType?: AtBadgeType;
    isLink?: boolean;
}
/**
 * @category Data Tables
 * @description A cell component for displaying a text with a badge. Set `isLink` and `click` to make the text a link to the row's record; the badge stays outside the link.
 */
export declare class AtTextBadgeCell implements ICellRendererComp {
    el: HTMLElement;
    textValue: string;
    badgeTextValue: string;
    params: AtITextBadgeCellParams;
    init(params: ICellRendererParams): void;
    getGui(): HTMLElement;
    refresh(params: ICellRendererParams): boolean;
    private applyParams;
    render(): any;
}
