export type AtTabTriggerLayout = 'vertical' | 'horizontal';
/**
 * @category Navigation
 * @description A tab trigger component for the tab selector.
 * @slot - Use this slot to add custom elements after the tab title.
 */
export declare class AtTabTrigger {
    /**
     * ID of the tab
     */
    tab_id: string;
    onTabIdChange(): void;
    /**
     * Title to be displayed in the tab
     */
    tab_title: string;
    /**
     * Styling based on the layout of the tabs
     */
    layout: AtTabTriggerLayout;
    /**
     * Applies styling when active
     */
    is_active: boolean;
    /**
     * If true, the tab will fill the parent container's width.
     * Set by parent <at-tabs> to control layout.
     */
    fill: boolean;
    el: HTMLElement;
    private hasLoaded;
    componentDidLoad(): void;
    connectedCallback(): void;
    private syncPanelReference;
    handleKeyDown(event: KeyboardEvent): void;
    render(): any;
}
