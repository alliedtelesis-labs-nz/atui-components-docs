import { EventEmitter } from '../../stencil-public-runtime';
import { Chart, ChartConfiguration, ChartDataset, Plugin } from 'chart.js';
import { AtChartColorPalette } from '../../types/chart-color';
import { AtChartHeight } from '../../types/chart';
export type AtLegendPosition = 'top' | 'bottom' | 'left' | 'right';
/**
 * @category Data Visualization
 * @description A compact, dashboard-friendly donut for the proportional distribution of categories, with the legend and center text beside it. Use when a dashboard widget shows how a whole divides into parts. Prefer `at-chart-donut` when the chart owns its surface and has room for a full legend.
 */
export declare class AtChartBreakdown {
    /**
     * Data to be shown in the chart. ChartDataset properties can be found
     * [here](https://www.chartjs.org/docs/latest/charts/doughnut.html#dataset-properties)
     */
    data: {
        labels: string[];
        datasets: ChartDataset[];
    };
    /**
     * Additional options to be added to the chart configuration
     */
    options?: object;
    /**
     * Height of the chart
     */
    height: AtChartHeight;
    /**
     * Position of the legend
     */
    legend_position: AtLegendPosition;
    /**
     * Options merged into the legend plugin config. ATUI defaults are preserved
     * unless explicitly overridden.
     */
    legend_options?: object;
    /**
     * Options merged into the tooltip plugin config. ATUI defaults are preserved
     * unless explicitly overridden.
     */
    tooltip_options?: object;
    /**
     * Pass the active theme value here to trigger a chart redraw when the theme
     * changes. The value itself is not used — any change to this prop causes the
     * chart to reinitialise so colors and text are re-read from CSS variables.
     */
    refresh_theme?: string;
    /**
     * Additional plugin options
     */
    plugins?: Plugin[];
    /**
     * Colour palette to use for the chart. Preset options are provided ChartColourPalette:
     * 'categorical' : For charts with data that have distinct labels and no natural order
     * 'sequential' : For charts with data that is numeric or is naturally ordered.
     * 'alert' : For charts that relate to health state. Note that data requires a specific order.
     * 'custom' : Use colors defined in data. If none are provided, the ChartJS default will be used.
     */
    color_palette: AtChartColorPalette;
    /**
     * Optional value text to display alongside the breakdown chart
     */
    center_value?: string;
    /**
     * Optional heading text to display alongside the breakdown chart
     */
    center_text?: string;
    /**
     * Controls the thickness of the ring. Value between 0 and 100.
     * 0 means no cutout (solid circle), 100 means maximum cutout (thin ring).
     * Default is 70.
     */
    cutout?: number;
    /**
     * Space in pixels between adjacent segments. The gap is transparent, so the
     * surface behind the chart shows through. `0` leaves the segments touching.
     */
    segment_gap: number;
    /**
     * Zero-based indexes of the segments to hide, as a legend click would. The
     * chart applies it on load and whenever it changes, so a host can show a
     * filter it holds elsewhere. Legend clicks still toggle segments on top of
     * it and emit `atuiLegendToggle`; a host that tracks them passes the
     * result back here.
     */
    hidden_indices: number[];
    /**
     * Emitted when a legend item is toggled. The event detail contains the
     * zero-based `index` of the toggled segment and `visible` — true if the
     * segment is now visible, false if it was hidden.
     *
     * The click that toggled it still bubbles, with `defaultPrevented` set, so
     * a host that acts on clicks around the chart (a clickable card) can tell
     * a legend click from a click on the rest of the chart.
     */
    atuiLegendToggle: EventEmitter<{
        index: number;
        visible: boolean;
    }>;
    el: HTMLElement;
    /** Tracks the canvas height set by Chart.js so the side-text div can be positioned next to it. */
    compactOffset: number;
    /**
     * Prevents initChart() from being re-called when only compactOffset changed
     * (i.e. the compact plugin updated the side-text position but the chart
     * config itself doesn't need rebuilding).
     */
    private skipInitOnUpdate;
    /**
     * Set when a prop that shapes the chart changes, so a `hidden_indices` or
     * `center_value` change in the same update cannot skip the rebuild.
     */
    private needsInit;
    /** Reference to the side-text div (center_value / center_text), used to
     *  detect overlap with the legend. */
    private sideTextEl?;
    /**
     * Legend font size (px), derived from --token-font-size-xs. Set in
     * initChart() and shared by the built-in legend, the custom left-align
     * legend, and the overflow guard, so all three stay in sync.
     */
    private legendFontPx;
    canvasEl: HTMLCanvasElement;
    config: ChartConfiguration;
    chart: Chart | null;
    private drawGate;
    /**
     * Getter method for the chart's configuration object
     * @returns Configuration of the chart
     */
    getConfig(): Promise<object>;
    /**
     * Manually trigger a chart resize to fit container dimensions.
     * The optional containerHeight parameter is accepted for API compatibility
     * but is no longer used — the chart self-sizes via its ResizeObserver.
     */
    resize(containerHeight?: number): Promise<void>;
    /**
     * Toggles the visibility of the dataset segment at the given index,
     * mirroring a click on the corresponding legend item. Emits
     * `atuiLegendToggle` with the new visibility state.
     */
    toggleLegendItem(index: number): Promise<void>;
    private toggleItemVisibility;
    /** No tooltip once every segment is hidden: there is nothing to point at. */
    private syncTooltip;
    /**
     * Sets each segment's visibility from `hidden_indices`. Emits nothing:
     * the host already knows what it passed.
     */
    private applyHiddenIndices;
    /**
     * `hidden_indices`, or none. A binding can pass null or undefined, and
     * Stencil does not restore the default; reading `.length` on it inside
     * the Chart constructor would leave a half-built chart on the canvas.
     */
    private hiddenIndices;
    onChartShapeChanged(): void;
    /**
     * Updates the visible segments in place, so the ring animates the change
     * rather than replaying its opening animation.
     */
    onHiddenIndicesChanged(): void;
    /**
     * When only center_value changes (e.g. because a legend item was toggled and
     * Angular recomputed the visible sum), we don't need to tear down and recreate
     * the whole chart — that would reset Chart.js's internal visibility state.
     * Instead, skip the next componentDidUpdate re-init and just re-render the
     * canvas so the side-text div picks up the new value.
     */
    onCenterValueChanged(): void;
    /**
     * Custom plugin that positions the doughnut flush to the left edge of the
     * canvas and draws the legend manually starting immediately to its right.
     * This replaces the built-in legend (which just centers the donut in the
     * remaining space and can leave large gaps).
     *
     * Supports the same toggle-visibility interaction as the built-in legend:
     * clicking an item hides/shows the corresponding slice (with strikethrough
     * and dimming), and hovering shows a pointer cursor.
     */
    private getLeftAlignPlugin;
    /**
     * Chart.js plugin that fires whenever Chart.js finishes resizing the canvas
     * (both on initial construction via its internal ResizeObserver, and on
     * explicit chart.resize() calls). Used to keep compactOffset in sync with
     * the actual canvas height so the side-text div is positioned correctly.
     */
    /**
     * Separates touching arcs by clearing a hairline along each segment boundary.
     *
     * Neither of the obvious approaches works here. A transparent `borderColor`
     * paints nothing, because `borderWidth` strokes over the arc rather than
     * carving into it. Chart.js `spacing` offsets every arc radially outward
     * instead of separating neighbours. Painting an opaque border in a resolved
     * surface token would work, but it has to guess which surface the chart is
     * on and be re-resolved whenever the theme changes.
     *
     * Erasing with `destination-out` avoids all of that: the gap becomes genuinely
     * transparent canvas, so the real background shows through in any theme and on
     * any card or panel. Boundaries are read from the live arc geometry, so the
     * gap tracks `hoverOffset` as segments lift.
     */
    private getSegmentGapPlugin;
    /**
     * Applies `hidden_indices` before the chart's first update. Applied after
     * construction instead, the opening animation already targets every
     * segment and draws them all until something else redraws the chart.
     */
    private getHiddenIndicesPlugin;
    /**
     * Marks a click on the built-in legend (top, bottom or left) as the
     * legend's. Chart.js hands canvas events to the legend one animation
     * frame late, after the click has bubbled, so `preventDefault()` in its
     * `onClick` comes too late for a host to see. This listener runs during
     * the click itself and hit-tests the same boxes the legend uses.
     */
    private getLegendClickMarkerPlugin;
    private getCompactOffsetPlugin;
    /**
     * Plugin that hides the built-in Chart.js legend before layout whenever the
     * canvas is too narrow or too short to display it in full. Runs on every
     * layout cycle so it responds to resize automatically.
     */
    private getLegendOverflowPlugin;
    initChart(): void;
    applyPresetPalette(colors: string[]): void;
    disconnectedCallback(): void;
    connectedCallback(): void;
    componentDidUpdate(): void;
    /**
     * componentDidLoad will be run, but if the props haven't been passed to it yet,
     * it will throw an error. So we catch this, and wait for the props to be passed
     * to the component where it will run componentDidUpdate.
     */
    componentDidLoad(): void;
    render(): any;
}
