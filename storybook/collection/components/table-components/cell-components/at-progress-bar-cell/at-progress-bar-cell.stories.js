const Template = (args) => `
<at-table page_size=${args.page_size}></at-table>
<script type="module">
import { defineCustomElement as defineTable } from './components/at-table.js';
import { AtProgressBarCell, defineCustomElement as defineProgressBarCell } from './components/at-progress-bar-cell.js';
defineTable();
defineProgressBarCell();
document.querySelector('at-table').table_data = ${JSON.stringify(args.table_data, null, 4)}
document.querySelector('at-table').col_defs = ${JSON.stringify(args.col_defs, null, 4).replace(/("?\*\*\*"?)|(\\)/g, '')}
document.querySelector('at-table')
    .createGrid()
    .then((api) => document.querySelector('at-table-actions').ag_grid = api)
</script>
`;
export default {
    title: 'Components/Table Components/Cell Components/Progress Bar Cell',
};
export const Default = Template.bind({});
Default.args = {
    col_defs: [
        {
            flex: 1,
            field: 'usage',
            colId: 'usage',
            sortable: false,
            headerName: 'Usage',
            cellRenderer: '***AtProgressBarCell***',
            cellRendererParams: {
                used: '***(data) => data.usage.used***',
                total: '***(data) => data.usage.total***',
                generateTooltip: '***(params) => `${params.data.usage.used} of ${params.data.usage.total} devices consuming this license`***',
            },
        },
    ],
    table_data: {
        items: [
            { _id: '1', usage: { used: 10, total: 25 } },
            { _id: '2', usage: { used: 18, total: 20 } },
            { _id: '3', usage: { used: 2, total: 10 } },
            { _id: '4', usage: { used: 0, total: 50 } },
        ],
        total: 4,
    },
    page_size: 10,
};
/**
 * The licensing Usage column: a bar per redeemed license, paired with a
 * separate `Used / Avail` text column. Tier-B is at 100% and Tier-D is over
 * its limit, so both colour as at-risk.
 */
export const LicenseUsage = Template.bind({});
LicenseUsage.args = {
    col_defs: [
        {
            flex: 1,
            field: 'license',
            colId: 'license',
            sortable: false,
            headerName: 'License (invoice)',
            valueGetter: "***(params) => params.data['license']***",
        },
        {
            width: 80,
            field: 'tier',
            colId: 'tier',
            sortable: false,
            headerName: 'Tier',
            valueGetter: "***(params) => params.data['tier']***",
        },
        {
            flex: 1,
            field: 'usage',
            colId: 'usage',
            sortable: false,
            headerName: 'Usage',
            cellRenderer: '***AtProgressBarCell***',
            cellRendererParams: {
                used: '***(data) => data.usage.used***',
                total: '***(data) => data.usage.total***',
            },
        },
        {
            width: 120,
            field: 'used_avail',
            colId: 'used_avail',
            sortable: false,
            headerName: 'Used / Avail',
            valueGetter: '***(params) => `${params.data.usage.used} / ${params.data.usage.total}`***',
        },
    ],
    table_data: {
        items: [
            {
                _id: '1',
                license: 'INV-20871',
                tier: 'A',
                usage: { used: 20, total: 25 },
            },
            {
                _id: '2',
                license: 'INV-20872',
                tier: 'B',
                usage: { used: 15, total: 15 },
            },
            {
                _id: '3',
                license: 'INV-20873',
                tier: 'C',
                usage: { used: 2, total: 10 },
            },
            {
                _id: '4',
                license: 'INV-20874',
                tier: 'D',
                usage: { used: 22, total: 20 },
            },
        ],
        total: 4,
    },
    page_size: 10,
};
/**
 * `thresholds` moves the warning/error breakpoints, and `label` replaces the
 * default percentage with custom text.
 */
export const CustomThresholdsAndLabel = Template.bind({});
CustomThresholdsAndLabel.args = {
    col_defs: [
        {
            flex: 1,
            field: 'usage',
            colId: 'usage',
            sortable: false,
            headerName: 'Usage',
            cellRenderer: '***AtProgressBarCell***',
            cellRendererParams: {
                used: '***(data) => data.usage.used***',
                total: '***(data) => data.usage.total***',
                thresholds: { warning: 60, error: 80 },
                size: 'lg',
                label: '***(data) => `${data.usage.used} of ${data.usage.total}`***',
            },
        },
    ],
    table_data: {
        items: [
            { _id: '1', usage: { used: 5, total: 25 } },
            { _id: '2', usage: { used: 16, total: 25 } },
            { _id: '3', usage: { used: 22, total: 25 } },
        ],
        total: 3,
    },
    page_size: 10,
};
/**
 * `hideLabel` drops the trailing percentage where an adjacent column already
 * carries the numbers.
 */
export const BarOnly = Template.bind({});
BarOnly.args = {
    col_defs: [
        {
            flex: 1,
            field: 'usage',
            colId: 'usage',
            sortable: false,
            headerName: 'Usage',
            cellRenderer: '***AtProgressBarCell***',
            cellRendererParams: {
                used: '***(data) => data.usage.used***',
                total: '***(data) => data.usage.total***',
                hideLabel: true,
            },
        },
    ],
    table_data: {
        items: [
            { _id: '1', usage: { used: 10, total: 25 } },
            { _id: '2', usage: { used: 18, total: 20 } },
        ],
        total: 2,
    },
    page_size: 10,
};
/**
 * `barWidth` fixes the bar's width so bars line up down the column, with a
 * short label of varying length beside each.
 */
export const FixedBarWidth = Template.bind({});
FixedBarWidth.args = {
    col_defs: [
        {
            initialWidth: 180,
            field: 'devices',
            colId: 'devices',
            sortable: false,
            headerName: 'Progress',
            cellRenderer: '***AtProgressBarCell***',
            cellRendererParams: {
                used: '***(data) => data.devices.updated***',
                total: '***(data) => data.devices.total***',
                barWidth: 80,
                label: '***(data) => `${data.devices.updated} of ${data.devices.total}`***',
            },
        },
    ],
    table_data: {
        items: [
            { _id: '1', devices: { updated: 2, total: 3 } },
            { _id: '2', devices: { updated: 12, total: 120 } },
            { _id: '3', devices: { updated: 0, total: 8 } },
        ],
        total: 3,
    },
    page_size: 10,
};
/**
 * `steps` and `currentStep` split each bar into stages, as a device moves through
 * Stage, Reboot and Verify. `mapValueToType` colours the current step, so a
 * failure shows at the step it happened on.
 */
export const Steps = Template.bind({});
Steps.args = {
    col_defs: [
        {
            initialWidth: 240,
            field: 'device',
            colId: 'device',
            sortable: false,
            headerName: 'Progress',
            cellRenderer: '***AtProgressBarCell***',
            cellRendererParams: {
                steps: 3,
                barWidth: 80,
                currentStep: '***(data) => data.device.step***',
                mapValueToType: '***(data) => data.device.type***',
                label: '***(data) => data.device.label***',
            },
        },
    ],
    table_data: {
        items: [
            {
                _id: '1',
                device: { step: 0, type: 'info', label: 'Not started' },
            },
            {
                _id: '2',
                device: { step: 2, type: 'info', label: '2 of 3 · Rebooting' },
            },
            {
                _id: '3',
                device: { step: 2, type: 'error', label: 'Failed at Reboot' },
            },
            {
                _id: '4',
                device: { step: 3, type: 'success', label: 'Updated' },
            },
        ],
        total: 4,
    },
    page_size: 10,
};
