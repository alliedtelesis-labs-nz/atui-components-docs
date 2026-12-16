import { h, Host, } from "@stencil/core";
import { ArcElement, Chart, DoughnutController, Filler, Legend, Tooltip, } from "chart.js";
import { AtChartColorPalette, readChartTextColors, readChartTypography, } from "../../types/chart-color";
import { getChartColors, resolveSeriesColors } from "../../utils/chart-color";
import { ChartDrawGate } from "../../utils/chart-draw-gate";
import { LEGEND_ITEM_PADDING, legendOverflowText, } from "../../utils/chart-legend";
const heightVariants = {
    xs: 'h-[70px]',
    sm: 'h-[160px]',
    md: 'h-[235px]',
    lg: 'h-[330px]',
    xl: 'h-[440px]',
    auto: 'h-full',
};
/**
 * @category Data Visualization
 * @description A compact, dashboard-friendly donut for the proportional distribution of categories, with the legend and center text beside it. Use when a dashboard widget shows how a whole divides into parts. Prefer `at-chart-donut` when the chart owns its surface and has room for a full legend.
 */
export class AtChartBreakdown {
    /**
     * Data to be shown in the chart. ChartDataset properties can be found
     * [here](https://www.chartjs.org/docs/latest/charts/doughnut.html#dataset-properties)
     */
    data;
    /**
     * Additional options to be added to the chart configuration
     */
    options;
    /**
     * Height of the chart
     */
    height = 'auto';
    /**
     * Position of the legend
     */
    legend_position = 'right';
    /**
     * Options merged into the legend plugin config. ATUI defaults are preserved
     * unless explicitly overridden.
     */
    legend_options;
    /**
     * Options merged into the tooltip plugin config. ATUI defaults are preserved
     * unless explicitly overridden.
     */
    tooltip_options;
    /**
     * Pass the active theme value here to trigger a chart redraw when the theme
     * changes. The value itself is not used — any change to this prop causes the
     * chart to reinitialise so colors and text are re-read from CSS variables.
     */
    refresh_theme;
    /**
     * Additional plugin options
     */
    plugins;
    /**
     * Colour palette to use for the chart. Preset options are provided ChartColourPalette:
     * 'categorical' : For charts with data that have distinct labels and no natural order
     * 'sequential' : For charts with data that is numeric or is naturally ordered.
     * 'alert' : For charts that relate to health state. Note that data requires a specific order.
     * 'custom' : Use colors defined in data. If none are provided, the ChartJS default will be used.
     */
    color_palette = AtChartColorPalette.CATEGORICAL;
    /**
     * Optional value text to display alongside the breakdown chart
     */
    center_value;
    /**
     * Optional heading text to display alongside the breakdown chart
     */
    center_text;
    /**
     * Controls the thickness of the ring. Value between 0 and 100.
     * 0 means no cutout (solid circle), 100 means maximum cutout (thin ring).
     * Default is 70.
     */
    cutout = 70;
    /**
     * Space in pixels between adjacent segments. The gap is transparent, so the
     * surface behind the chart shows through. `0` leaves the segments touching.
     */
    segment_gap = 0;
    /**
     * Zero-based indexes of the segments to hide, as a legend click would. The
     * chart applies it on load and whenever it changes, so a host can show a
     * filter it holds elsewhere. Legend clicks still toggle segments on top of
     * it and emit `atuiLegendToggle`; a host that tracks them passes the
     * result back here.
     */
    hidden_indices = [];
    /**
     * Emitted when a legend item is toggled. The event detail contains the
     * zero-based `index` of the toggled segment and `visible` — true if the
     * segment is now visible, false if it was hidden.
     *
     * The click that toggled it still bubbles, with `defaultPrevented` set, so
     * a host that acts on clicks around the chart (a clickable card) can tell
     * a legend click from a click on the rest of the chart.
     */
    atuiLegendToggle;
    el;
    /** Tracks the canvas height set by Chart.js so the side-text div can be positioned next to it. */
    compactOffset = 0;
    /**
     * Prevents initChart() from being re-called when only compactOffset changed
     * (i.e. the compact plugin updated the side-text position but the chart
     * config itself doesn't need rebuilding).
     */
    skipInitOnUpdate = false;
    /**
     * Set when a prop that shapes the chart changes, so a `hidden_indices` or
     * `center_value` change in the same update cannot skip the rebuild.
     */
    needsInit = false;
    /** Reference to the side-text div (center_value / center_text), used to
     *  detect overlap with the legend. */
    sideTextEl;
    /**
     * Legend font size (px), derived from --token-font-size-xs. Set in
     * initChart() and shared by the built-in legend, the custom left-align
     * legend, and the overflow guard, so all three stay in sync.
     */
    legendFontPx = 11;
    canvasEl;
    config;
    chart;
    drawGate = null;
    /**
     * Getter method for the chart's configuration object
     * @returns Configuration of the chart
     */
    async getConfig() {
        return this.config;
    }
    /**
     * Manually trigger a chart resize to fit container dimensions.
     * The optional containerHeight parameter is accepted for API compatibility
     * but is no longer used — the chart self-sizes via its ResizeObserver.
     */
    async resize(containerHeight) {
        void containerHeight; // backwards-compat; chart self-sizes via ResizeObserver
        if (this.chart) {
            this.chart.resize();
        }
    }
    /**
     * Toggles the visibility of the dataset segment at the given index,
     * mirroring a click on the corresponding legend item. Emits
     * `atuiLegendToggle` with the new visibility state.
     */
    async toggleLegendItem(index) {
        if (this.chart) {
            this.toggleItemVisibility(this.chart, index);
        }
    }
    toggleItemVisibility(chart, idx) {
        chart.toggleDataVisibility(idx);
        this.syncTooltip(chart);
        chart.update();
        this.atuiLegendToggle.emit({
            index: idx,
            visible: chart.getDataVisibility(idx),
        });
    }
    /** No tooltip once every segment is hidden: there is nothing to point at. */
    syncTooltip(chart) {
        const anyVisible = chart.data.labels?.some((_, i) => chart.getDataVisibility(i));
        if (chart.options.plugins?.tooltip) {
            chart.options.plugins.tooltip.enabled = !!anyVisible;
        }
    }
    /**
     * Sets each segment's visibility from `hidden_indices`. Emits nothing:
     * the host already knows what it passed.
     */
    applyHiddenIndices(chart) {
        const hidden = this.hiddenIndices();
        const count = chart.data.labels?.length ?? 0;
        for (let i = 0; i < count; i++) {
            const shouldShow = !hidden.includes(i);
            if (chart.getDataVisibility(i) !== shouldShow) {
                chart.toggleDataVisibility(i);
            }
        }
        this.syncTooltip(chart);
    }
    /**
     * `hidden_indices`, or none. A binding can pass null or undefined, and
     * Stencil does not restore the default; reading `.length` on it inside
     * the Chart constructor would leave a half-built chart on the canvas.
     */
    hiddenIndices() {
        return this.hidden_indices ?? [];
    }
    onChartShapeChanged() {
        this.needsInit = true;
    }
    /**
     * Updates the visible segments in place, so the ring animates the change
     * rather than replaying its opening animation.
     */
    onHiddenIndicesChanged() {
        // A rebuild is coming in this update: it applies hidden_indices itself.
        if (this.chart && !this.needsInit) {
            this.skipInitOnUpdate = true;
            this.applyHiddenIndices(this.chart);
            this.chart.update();
        }
    }
    /**
     * When only center_value changes (e.g. because a legend item was toggled and
     * Angular recomputed the visible sum), we don't need to tear down and recreate
     * the whole chart — that would reset Chart.js's internal visibility state.
     * Instead, skip the next componentDidUpdate re-init and just re-render the
     * canvas so the side-text div picks up the new value.
     */
    onCenterValueChanged() {
        if (this.chart) {
            this.skipInitOnUpdate = true;
            this.chart.render();
        }
    }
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
    getLeftAlignPlugin() {
        // Each item's swatch and text, so only a click on the item itself
        // toggles it, not one anywhere along its row.
        const hitRegions = [];
        const hitAt = (x, y) => hitRegions.find((r) => y >= r.top && y <= r.bottom && x >= r.left && x <= r.right);
        let clickHandler = null;
        let mouseMoveHandler = null;
        return {
            id: 'leftAlignDonut',
            afterInit: (chart) => {
                clickHandler = (e) => {
                    const rect = chart.canvas.getBoundingClientRect();
                    // chartArea coordinates are in CSS-pixel space (Chart.js applies
                    // ctx.scale(dpr, dpr) so drawing commands use CSS pixels).
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    // Ignore clicks inside the donut area.
                    if (x < chart.chartArea.right)
                        return;
                    const region = hitAt(x, y);
                    if (region) {
                        // Marks the click as the legend's, so a host that
                        // acts on clicks around the chart can skip it. It
                        // still bubbles, for outside-click listeners.
                        e.preventDefault();
                        this.toggleItemVisibility(chart, region.index);
                    }
                };
                mouseMoveHandler = (e) => {
                    const rect = chart.canvas.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    if (x < chart.chartArea.right) {
                        chart.canvas.style.cursor = '';
                        return;
                    }
                    chart.canvas.style.cursor = hitAt(x, y) ? 'pointer' : '';
                };
                chart.canvas.addEventListener('click', clickHandler);
                chart.canvas.addEventListener('mousemove', mouseMoveHandler);
            },
            beforeDestroy: (chart) => {
                if (clickHandler) {
                    chart.canvas.removeEventListener('click', clickHandler);
                    clickHandler = null;
                }
                if (mouseMoveHandler) {
                    chart.canvas.removeEventListener('mousemove', mouseMoveHandler);
                    mouseMoveHandler = null;
                }
                chart.canvas.style.cursor = '';
            },
            afterLayout: (chart) => {
                const { chartArea } = chart;
                const availableHeight = chartArea.bottom - chartArea.top;
                // Shrink the chart area to a square on the left edge.
                // The DoughnutController reads chartArea to compute its center
                // and radius, so this pushes the donut hard-left.
                chartArea.right = chartArea.left + availableHeight;
            },
            afterDraw: (chart) => {
                const { chartArea, ctx, data } = chart;
                const legendY = chartArea.top;
                const swatchSize = 10;
                const swatchGap = 6;
                // Rebuild hit regions each draw so they stay in sync with layout.
                hitRegions.length = 0;
                ctx.save();
                const legendFontPx = this.legend_options?.labels?.font?.size ??
                    this.legendFontPx;
                const legendFontFamily = this.legend_options?.labels?.font?.family ??
                    'sans-serif';
                ctx.font = `${legendFontPx}px ${legendFontFamily}`;
                ctx.textAlign = 'left';
                ctx.textBaseline = 'middle';
                const lineHeight = Math.max(legendFontPx, swatchSize) + LEGEND_ITEM_PADDING;
                const widestLabel = Math.max(...(data.labels?.map((label) => ctx.measureText(String(label)).width) ?? [0]));
                const legendWidth = swatchSize + swatchGap + widestLabel;
                // The legend is drawn immediately to the right of the donut,
                // using whatever space remains on the canvas.
                const availableLegendWidth = Math.max(chart.width - chartArea.right, 0);
                const legendX = chartArea.right +
                    Math.max((availableLegendWidth - legendWidth) / 1.25, 0);
                const legendRight = legendX + legendWidth;
                // Hide entirely if the legend is too wide to fit.
                if (legendWidth > availableLegendWidth) {
                    hitRegions.length = 0;
                    ctx.restore();
                    return;
                }
                // Only hide the legend for overlapping the side-text div
                // (center_value / center_text) if it actually overlaps it,
                // measured against the div's real rendered position.
                if (this.sideTextEl) {
                    const canvasRect = chart.canvas.getBoundingClientRect();
                    const textRect = this.sideTextEl.getBoundingClientRect();
                    const textLeft = textRect.left - canvasRect.left;
                    const textRight = textRect.right - canvasRect.left;
                    const overlaps = legendX < textRight && legendRight > textLeft;
                    if (overlaps) {
                        hitRegions.length = 0;
                        ctx.restore();
                        return;
                    }
                }
                // Collapse items that don't fit vertically into "and N more",
                // matching the overflow behaviour of applyLegendOverflow.
                const availableLegendHeight = chartArea.bottom - chartArea.top;
                const totalItems = data.labels?.length ?? 0;
                const maxItems = Math.max(1, Math.floor(availableLegendHeight / lineHeight));
                const hasOverflow = totalItems > maxItems;
                const itemsToShow = hasOverflow ? maxItems - 1 : totalItems;
                const overflowCount = totalItems - itemsToShow;
                (data.labels ?? [])
                    .slice(0, itemsToShow)
                    .forEach((label, i) => {
                    const dataset = data.datasets[0];
                    const bgColors = dataset.backgroundColor;
                    const color = bgColors?.[i] ?? '#ccc';
                    const centerY = legendY + i * lineHeight + lineHeight / 2;
                    const isHidden = !chart.getDataVisibility(i);
                    // Register clickable area for this item: its swatch
                    // and text, with a little slack either side.
                    hitRegions.push({
                        top: legendY + i * lineHeight,
                        bottom: legendY + (i + 1) * lineHeight,
                        left: legendX - 2,
                        right: legendX +
                            swatchSize +
                            swatchGap +
                            ctx.measureText(String(label)).width +
                            2,
                        index: i,
                    });
                    // Dim hidden items to match built-in legend behaviour.
                    ctx.globalAlpha = isHidden ? 0.4 : 1;
                    // Colour swatch
                    ctx.fillStyle = color;
                    ctx.fillRect(legendX, centerY - swatchSize / 2, swatchSize, swatchSize);
                    // Label text
                    const labelStr = label;
                    const textX = legendX + swatchSize + swatchGap;
                    ctx.fillStyle = readChartTextColors().label;
                    ctx.fillText(labelStr, textX, centerY);
                    // Strikethrough for hidden items.
                    if (isHidden) {
                        const textWidth = ctx.measureText(labelStr).width;
                        ctx.fillRect(textX, centerY, textWidth, 1);
                    }
                    ctx.globalAlpha = 1;
                });
                // "and N more" overflow indicator — no swatch, not clickable.
                if (hasOverflow) {
                    const overflowText = legendOverflowText(chart, overflowCount);
                    // Guard: the overflow text may be wider than any data label,
                    // so check its width against the available column before drawing.
                    const overflowTextWidth = swatchSize +
                        swatchGap +
                        ctx.measureText(overflowText).width;
                    if (overflowTextWidth > availableLegendWidth) {
                        hitRegions.length = 0;
                        ctx.restore();
                        return;
                    }
                    const overflowY = legendY + itemsToShow * lineHeight + lineHeight / 2;
                    ctx.globalAlpha = 1;
                    ctx.fillStyle = readChartTextColors().label;
                    ctx.fillText(overflowText, legendX + swatchSize + swatchGap, overflowY);
                }
                ctx.restore();
            },
        };
    }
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
    getSegmentGapPlugin() {
        return {
            id: 'AtSegmentGapPlugin',
            afterDatasetsDraw: (chart) => {
                const ctx = chart.ctx;
                if (!ctx || !(this.segment_gap > 0)) {
                    return;
                }
                const arcs = (chart.getDatasetMeta(0)?.data ??
                    []);
                const visible = arcs.filter((arc) => arc.circumference > 0);
                // A single visible segment is a closed ring with no neighbour to
                // separate from — cutting it would just leave an arbitrary seam.
                if (visible.length < 2) {
                    return;
                }
                ctx.save();
                ctx.globalCompositeOperation = 'destination-out';
                ctx.lineWidth = this.segment_gap;
                ctx.strokeStyle = '#000';
                for (const arc of visible) {
                    const { x, y, innerRadius, outerRadius, startAngle } = arc;
                    const cos = Math.cos(startAngle);
                    const sin = Math.sin(startAngle);
                    ctx.beginPath();
                    ctx.moveTo(x + cos * innerRadius, y + sin * innerRadius);
                    ctx.lineTo(x + cos * outerRadius, y + sin * outerRadius);
                    ctx.stroke();
                }
                ctx.restore();
            },
        };
    }
    /**
     * Applies `hidden_indices` before the chart's first update. Applied after
     * construction instead, the opening animation already targets every
     * segment and draws them all until something else redraws the chart.
     */
    getHiddenIndicesPlugin() {
        return {
            id: 'hiddenIndices',
            afterInit: (chart) => {
                if (this.hiddenIndices().length) {
                    this.applyHiddenIndices(chart);
                }
            },
        };
    }
    /**
     * Marks a click on the built-in legend (top, bottom or left) as the
     * legend's. Chart.js hands canvas events to the legend one animation
     * frame late, after the click has bubbled, so `preventDefault()` in its
     * `onClick` comes too late for a host to see. This listener runs during
     * the click itself and hit-tests the same boxes the legend uses.
     */
    getLegendClickMarkerPlugin() {
        let marker = null;
        return {
            id: 'legendClickMarker',
            afterInit: (chart) => {
                marker = (e) => {
                    const legend = chart.legend;
                    if (!legend?.options?.display)
                        return;
                    const rect = chart.canvas.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    const hit = legend.legendHitBoxes?.some((b) => x >= b.left &&
                        x <= b.left + b.width &&
                        y >= b.top &&
                        y <= b.top + b.height);
                    if (hit)
                        e.preventDefault();
                };
                chart.canvas.addEventListener('click', marker);
            },
            beforeDestroy: (chart) => {
                if (marker)
                    chart.canvas.removeEventListener('click', marker);
                marker = null;
            },
        };
    }
    getCompactOffsetPlugin() {
        return {
            id: 'compactOffsetTracker',
            resize: (chart) => {
                const h = parseFloat(chart.canvas.style.height) ||
                    chart.canvas.getBoundingClientRect().height;
                if (h <= 0)
                    return;
                if (h !== this.compactOffset) {
                    this.skipInitOnUpdate = true;
                    this.compactOffset = h;
                }
            },
        };
    }
    /**
     * Plugin that hides the built-in Chart.js legend before layout whenever the
     * canvas is too narrow or too short to display it in full. Runs on every
     * layout cycle so it responds to resize automatically.
     */
    getLegendOverflowPlugin() {
        return {
            id: 'legendOverflowGuard',
            beforeLayout: (chart) => {
                // Skip when the left-align plugin is active (built-in legend
                // is already disabled in that mode).
                const isLeftAlignMode = this.legend_position === 'right';
                if (isLeftAlignMode) {
                    return;
                }
                const userDisplay = this.legend_options?.display ?? true;
                const labelCount = chart.data.labels?.length ?? 0;
                if (!userDisplay || labelCount === 0) {
                    return;
                }
                const legendFontPx = this.legend_options?.labels?.font?.size ??
                    this.legendFontPx;
                const legendFontFamily = this.legend_options?.labels?.font?.family ??
                    'sans-serif';
                const itemHeight = legendFontPx + LEGEND_ITEM_PADDING;
                const swatchSize = 10;
                const swatchGap = 6;
                const ctx = chart.ctx;
                ctx.save();
                ctx.font = `${legendFontPx}px ${legendFontFamily}`;
                const widestLabel = Math.max(...(chart.data.labels?.map((l) => ctx.measureText(String(l)).width) ?? [0]));
                ctx.restore();
                // Chart.js adds labels.padding on each side of a legend item.
                const requiredWidth = swatchSize +
                    swatchGap +
                    widestLabel +
                    LEGEND_ITEM_PADDING * 2;
                const requiredHeight = labelCount * itemHeight + LEGEND_ITEM_PADDING * 2;
                const pos = this.legend_position;
                let fits;
                if (pos === 'right' || pos === 'left') {
                    // Legend sits on the side — needs vertical room for all items
                    // and enough horizontal room beside the chart.
                    fits =
                        chart.height >= requiredHeight &&
                            chart.width >= requiredWidth + 60;
                }
                else {
                    // Legend sits on top/bottom — needs horizontal room for all
                    // items and enough total height to leave room for the chart.
                    fits =
                        chart.width >= requiredWidth &&
                            chart.height >= requiredHeight + 60;
                }
                chart.options.plugins.legend.display = fits;
            },
        };
    }
    initChart() {
        Chart.register(DoughnutController, ArcElement, Legend, Tooltip, Filler);
        const dpr = window.devicePixelRatio || 1;
        const colors = getChartColors(this.color_palette);
        const textColors = readChartTextColors();
        const typography = readChartTypography(this.canvasEl);
        this.legendFontPx = Math.round(typography.remPx * typography.legendRem);
        if (colors) {
            this.applyPresetPalette(colors);
        }
        // The breakdown chart always renders in its compact layout: the donut
        // is pushed to the left edge and, when the legend sits on the right,
        // a custom legend is drawn alongside it.
        const useLeftAlign = this.legend_position === 'right';
        const plugins = this.plugins ? [...this.plugins] : [];
        plugins.push(this.getSegmentGapPlugin());
        if (useLeftAlign) {
            plugins.push(this.getLeftAlignPlugin());
        }
        else {
            plugins.push(this.getLegendClickMarkerPlugin());
        }
        plugins.push(this.getCompactOffsetPlugin());
        plugins.push(this.getLegendOverflowPlugin());
        plugins.push(this.getHiddenIndicesPlugin());
        this.config = {
            type: 'doughnut',
            data: {
                ...this.data,
                datasets: this.data.datasets.map((dataset) => ({
                    ...dataset,
                    cutout: `${this.cutout}%`,
                })),
            },
            options: {
                devicePixelRatio: dpr,
                maintainAspectRatio: false,
                aspectRatio: 1,
                layout: { padding: 5 },
                interaction: { mode: 'nearest', intersect: true },
                datasets: {
                    doughnut: {
                        borderWidth: 0,
                        hoverBorderWidth: 0,
                        hoverOffset: 4,
                    },
                },
                plugins: {
                    legend: {
                        onHover: (event) => {
                            if (event.native) {
                                event.native.target.style.cursor = 'pointer';
                            }
                        },
                        ...(this.legend_options || {}),
                        labels: {
                            boxWidth: 10,
                            boxHeight: 10,
                            padding: LEGEND_ITEM_PADDING,
                            font: { size: this.legendFontPx },
                            useBorderRadius: true,
                            borderRadius: 2,
                            color: textColors.label,
                            generateLabels: (chart) => {
                                const original = Chart.overrides.doughnut.plugins.legend.labels.generateLabels(chart);
                                return original.map((label) => ({
                                    ...label,
                                    lineWidth: 0,
                                    fontColor: textColors.label,
                                }));
                            },
                            ...(this.legend_options?.labels || {}),
                        },
                        onClick: (_evt, legendItem, legend) => {
                            const idx = legendItem.index;
                            if (idx === undefined)
                                return;
                            // getLegendClickMarkerPlugin has already marked
                            // the click: this runs a frame after it.
                            this.toggleItemVisibility(legend.chart, idx);
                        },
                        position: this.legend_position,
                        fullSize: true,
                        // Built-in legend is replaced by the custom plugin when
                        // left-align mode is active.
                        display: useLeftAlign
                            ? false
                            : (this.legend_options?.display ?? true),
                    },
                    tooltip: {
                        mode: 'nearest',
                        intersect: true,
                        position: 'nearest',
                        boxWidth: 10,
                        boxHeight: 10,
                        boxPadding: 4,
                        padding: { x: 10, y: 4 },
                        backgroundColor: textColors.tooltipBg,
                        borderColor: textColors.tooltipBg,
                        titleColor: textColors.tooltipTitle,
                        bodyColor: textColors.tooltipBody,
                        ...(this.tooltip_options || {}),
                        callbacks: {
                            labelColor: (ctx) => {
                                const bg = ctx.dataset.backgroundColor;
                                const color = Array.isArray(bg)
                                    ? bg[ctx.dataIndex]
                                    : bg;
                                return {
                                    borderColor: 'transparent',
                                    backgroundColor: color,
                                    borderWidth: 0,
                                    borderRadius: 2,
                                };
                            },
                            ...(this.tooltip_options?.callbacks || {}),
                        },
                        filter: (ctx) => ctx.chart.getDataVisibility(ctx.dataIndex),
                        enabled: true,
                    },
                },
                ...(this.options || {}),
            },
            plugins,
        };
        this.needsInit = false;
        if (this.chart) {
            this.chart.destroy();
        }
        // Chart.js leaves inline width/height styles on the canvas when it is
        // destroyed. Inline styles beat CSS classes, so clear them so the CSS
        // classes (managed by Stencil) determine the initial size for the new chart.
        this.canvasEl.style.width = '';
        this.canvasEl.style.height = '';
        this.chart = new Chart(this.canvasEl, this.config);
    }
    applyPresetPalette(colors) {
        if (this.color_palette === AtChartColorPalette.CUSTOM) {
            return;
        }
        this.data.datasets = this.data.datasets.map((dataset) => {
            const color = resolveSeriesColors(colors, dataset.data.length, this.color_palette);
            return {
                ...dataset,
                backgroundColor: color,
                hoverBackgroundColor: color,
                borderColor: color,
                hoverBorderColor: color,
            };
        });
    }
    disconnectedCallback() {
        this.drawGate?.disconnect();
        this.drawGate = null;
        this.chart?.destroy();
        this.chart = null;
    }
    connectedCallback() {
        this.drawGate = new ChartDrawGate(this.el, () => {
            if (this.data?.datasets?.length) {
                this.initChart();
            }
        });
        this.drawGate.requestDraw();
    }
    componentDidUpdate() {
        if (this.skipInitOnUpdate && !this.needsInit) {
            this.skipInitOnUpdate = false;
            // Re-render so the custom legend picks up any DOM position changes
            // (e.g. sideTextEl shift after a compactOffset update) without
            // tearing down and rebuilding the Chart.js instance.
            this.chart?.render();
            return;
        }
        this.skipInitOnUpdate = false;
        this.drawGate?.requestDraw();
    }
    /**
     * componentDidLoad will be run, but if the props haven't been passed to it yet,
     * it will throw an error. So we catch this, and wait for the props to be passed
     * to the component where it will run componentDidUpdate.
     */
    componentDidLoad() {
        this.drawGate?.requestDraw();
    }
    render() {
        const showSideText = this.center_value || this.center_text;
        const typography = showSideText
            ? readChartTypography(this.el)
            : undefined;
        return (h(Host, { key: '0988f46bd4b9f7e089cfb93698cb1224078c5580', style: {
                height: '100%',
                width: '100%',
                minHeight: '65px',
                position: 'relative',
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'flex-start',
            } }, h("canvas", { key: 'eda880c9b1a6e7538d5307a3ec93639e6264e278', class: heightVariants[this.height], style: {
                aspectRatio: '1 / 1',
                flexShrink: '0',
            }, ref: (el) => {
                if (el) {
                    this.canvasEl = el;
                }
            } }), showSideText && (h("div", { key: 'ab363ad28cee07a8d8dd2c8a6e5b504d33b791d1', class: "flex flex-col justify-center ps-8", style: {
                position: 'absolute',
                left: `${this.compactOffset}px`,
            }, ref: (el) => {
                this.sideTextEl = el ?? undefined;
            } }, this.center_value && (h("span", { key: 'fa2304c4a8b10a7f33285f537a3e9b0002b08541', style: {
                fontSize: `${typography.valueRem}rem`,
                fontWeight: String(typography.weightBold),
                lineHeight: '1.1',
                color: 'var(--chart-title)',
            } }, this.center_value)), this.center_text && (h("span", { key: 'bc7fe6122b484b1fb19187e32b52597bfe67ae78', style: {
                fontSize: `${typography.textRem}rem`,
                fontWeight: String(typography.weightLight),
                color: 'var(--chart-title)',
            } }, this.center_text))))));
    }
    static get is() { return "at-chart-breakdown"; }
    static get properties() {
        return {
            "data": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "{\n        labels: string[];\n        datasets: ChartDataset[];\n    }",
                    "resolved": "{ labels: string[]; datasets: ChartDataset[]; }",
                    "references": {
                        "ChartDataset": {
                            "location": "import",
                            "path": "chart.js",
                            "id": "../node_modules/chart.js/dist/types.d.ts::ChartDataset",
                            "referenceLocation": "ChartDataset"
                        }
                    }
                },
                "required": true,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Data to be shown in the chart. ChartDataset properties can be found\n[here](https://www.chartjs.org/docs/latest/charts/doughnut.html#dataset-properties)"
                },
                "getter": false,
                "setter": false
            },
            "options": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "object",
                    "resolved": "object",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Additional options to be added to the chart configuration"
                },
                "getter": false,
                "setter": false
            },
            "height": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "AtChartHeight",
                    "resolved": "\"auto\" | \"lg\" | \"md\" | \"sm\" | \"xl\" | \"xs\"",
                    "references": {
                        "AtChartHeight": {
                            "location": "import",
                            "path": "../../types/chart",
                            "id": "src/types/chart.ts::AtChartHeight",
                            "referenceLocation": "AtChartHeight"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Height of the chart"
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "height",
                "defaultValue": "'auto'"
            },
            "legend_position": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "AtLegendPosition",
                    "resolved": "\"bottom\" | \"left\" | \"right\" | \"top\"",
                    "references": {
                        "AtLegendPosition": {
                            "location": "local",
                            "path": "/home/runner/work/atui-components/atui-components/atui-components-stencil/src/components/at-chart-breakdown/at-chart-breakdown.tsx",
                            "id": "src/components/at-chart-breakdown/at-chart-breakdown.tsx::AtLegendPosition"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Position of the legend"
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "legend_position",
                "defaultValue": "'right'"
            },
            "legend_options": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "object",
                    "resolved": "object",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Options merged into the legend plugin config. ATUI defaults are preserved\nunless explicitly overridden."
                },
                "getter": false,
                "setter": false
            },
            "tooltip_options": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "object",
                    "resolved": "object",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Options merged into the tooltip plugin config. ATUI defaults are preserved\nunless explicitly overridden."
                },
                "getter": false,
                "setter": false
            },
            "refresh_theme": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Pass the active theme value here to trigger a chart redraw when the theme\nchanges. The value itself is not used \u2014 any change to this prop causes the\nchart to reinitialise so colors and text are re-read from CSS variables."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "refresh_theme"
            },
            "plugins": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "Plugin[]",
                    "resolved": "Plugin<keyof ChartTypeRegistry, AnyObject>[]",
                    "references": {
                        "Plugin": {
                            "location": "import",
                            "path": "chart.js",
                            "id": "../node_modules/chart.js/dist/types.d.ts::Plugin",
                            "referenceLocation": "Plugin"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Additional plugin options"
                },
                "getter": false,
                "setter": false
            },
            "color_palette": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "AtChartColorPalette",
                    "resolved": "AtChartColorPalette.ALERT | AtChartColorPalette.CATEGORICAL | AtChartColorPalette.CUSTOM | AtChartColorPalette.DEVICE_STATUS | AtChartColorPalette.ONBOARDING_STATUS | AtChartColorPalette.SEQUENTIAL",
                    "references": {
                        "AtChartColorPalette": {
                            "location": "import",
                            "path": "../../types/chart-color",
                            "id": "src/types/chart-color.ts::AtChartColorPalette",
                            "referenceLocation": "AtChartColorPalette"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Colour palette to use for the chart. Preset options are provided ChartColourPalette:\n'categorical' : For charts with data that have distinct labels and no natural order\n'sequential' : For charts with data that is numeric or is naturally ordered.\n'alert' : For charts that relate to health state. Note that data requires a specific order.\n'custom' : Use colors defined in data. If none are provided, the ChartJS default will be used."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "color_palette",
                "defaultValue": "AtChartColorPalette.CATEGORICAL"
            },
            "center_value": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Optional value text to display alongside the breakdown chart"
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "center_value"
            },
            "center_text": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Optional heading text to display alongside the breakdown chart"
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "center_text"
            },
            "cutout": {
                "type": "number",
                "mutable": false,
                "complexType": {
                    "original": "number",
                    "resolved": "number",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Controls the thickness of the ring. Value between 0 and 100.\n0 means no cutout (solid circle), 100 means maximum cutout (thin ring).\nDefault is 70."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "cutout",
                "defaultValue": "70"
            },
            "segment_gap": {
                "type": "number",
                "mutable": false,
                "complexType": {
                    "original": "number",
                    "resolved": "number",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Space in pixels between adjacent segments. The gap is transparent, so the\nsurface behind the chart shows through. `0` leaves the segments touching."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "segment_gap",
                "defaultValue": "0"
            },
            "hidden_indices": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "number[]",
                    "resolved": "number[]",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Zero-based indexes of the segments to hide, as a legend click would. The\nchart applies it on load and whenever it changes, so a host can show a\nfilter it holds elsewhere. Legend clicks still toggle segments on top of\nit and emit `atuiLegendToggle`; a host that tracks them passes the\nresult back here."
                },
                "getter": false,
                "setter": false,
                "defaultValue": "[]"
            }
        };
    }
    static get states() {
        return {
            "compactOffset": {}
        };
    }
    static get events() {
        return [{
                "method": "atuiLegendToggle",
                "name": "atuiLegendToggle",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emitted when a legend item is toggled. The event detail contains the\nzero-based `index` of the toggled segment and `visible` \u2014 true if the\nsegment is now visible, false if it was hidden.\n\nThe click that toggled it still bubbles, with `defaultPrevented` set, so\na host that acts on clicks around the chart (a clickable card) can tell\na legend click from a click on the rest of the chart."
                },
                "complexType": {
                    "original": "{\n        index: number;\n        visible: boolean;\n    }",
                    "resolved": "{ index: number; visible: boolean; }",
                    "references": {}
                }
            }];
    }
    static get methods() {
        return {
            "getConfig": {
                "complexType": {
                    "signature": "() => Promise<object>",
                    "parameters": [],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        }
                    },
                    "return": "Promise<object>"
                },
                "docs": {
                    "text": "Getter method for the chart's configuration object",
                    "tags": [{
                            "name": "returns",
                            "text": "Configuration of the chart"
                        }]
                }
            },
            "resize": {
                "complexType": {
                    "signature": "(containerHeight?: number) => Promise<void>",
                    "parameters": [{
                            "name": "containerHeight",
                            "type": "number",
                            "docs": ""
                        }],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        }
                    },
                    "return": "Promise<void>"
                },
                "docs": {
                    "text": "Manually trigger a chart resize to fit container dimensions.\nThe optional containerHeight parameter is accepted for API compatibility\nbut is no longer used \u2014 the chart self-sizes via its ResizeObserver.",
                    "tags": []
                }
            },
            "toggleLegendItem": {
                "complexType": {
                    "signature": "(index: number) => Promise<void>",
                    "parameters": [{
                            "name": "index",
                            "type": "number",
                            "docs": ""
                        }],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        }
                    },
                    "return": "Promise<void>"
                },
                "docs": {
                    "text": "Toggles the visibility of the dataset segment at the given index,\nmirroring a click on the corresponding legend item. Emits\n`atuiLegendToggle` with the new visibility state.",
                    "tags": []
                }
            }
        };
    }
    static get elementRef() { return "el"; }
    static get watchers() {
        return [{
                "propName": "data",
                "methodName": "onChartShapeChanged"
            }, {
                "propName": "options",
                "methodName": "onChartShapeChanged"
            }, {
                "propName": "plugins",
                "methodName": "onChartShapeChanged"
            }, {
                "propName": "color_palette",
                "methodName": "onChartShapeChanged"
            }, {
                "propName": "refresh_theme",
                "methodName": "onChartShapeChanged"
            }, {
                "propName": "legend_position",
                "methodName": "onChartShapeChanged"
            }, {
                "propName": "legend_options",
                "methodName": "onChartShapeChanged"
            }, {
                "propName": "tooltip_options",
                "methodName": "onChartShapeChanged"
            }, {
                "propName": "cutout",
                "methodName": "onChartShapeChanged"
            }, {
                "propName": "hidden_indices",
                "methodName": "onHiddenIndicesChanged"
            }, {
                "propName": "center_value",
                "methodName": "onCenterValueChanged"
            }];
    }
}
