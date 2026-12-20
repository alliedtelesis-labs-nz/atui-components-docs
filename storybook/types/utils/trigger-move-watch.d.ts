export interface TriggerMoveWatch {
    hasMoved(): boolean;
    dispose(): void;
}
export declare function watchTriggerMove(trigger: HTMLElement, { followsScroll }: {
    followsScroll: boolean;
}): TriggerMoveWatch;
