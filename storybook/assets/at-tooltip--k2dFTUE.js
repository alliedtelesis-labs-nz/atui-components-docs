import{j as t,M as l}from"./index-DIo8FLCi.js";import{useMDXComponents as a}from"./index-BFQAKWYv.js";import{at as i}from"./MermaidMarkdown-BaLeFoTg.js";import"./iframe-BMhgoSIM.js";import"./index-DGnb9v-d.js";import"./index-DrFu-skq.js";const r=`# at-tooltip

<!-- Auto Generated Below -->


## Properties

| Property       | Attribute      | Description                                                                                                                                                                                                                                                                                      | Type                                     | Default     |
| -------------- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------- | ----------- |
| \`align\`        | \`align\`        | Alignment of opened tooltip element relative to trigger element.                                                                                                                                                                                                                                 | \`"center" \\| "end" \\| "start"\`           | \`'center'\`  |
| \`delay\`        | \`delay\`        | Delay before showing and hiding the tooltip when interacting with the trigger element.                                                                                                                                                                                                           | \`number\`                                 | \`0\`         |
| \`disabled\`     | \`disabled\`     | Prevent opening tooltip                                                                                                                                                                                                                                                                          | \`boolean\`                                | \`false\`     |
| \`offset\`       | \`offset\`       | Offset in pixels from the edge of the trigger element                                                                                                                                                                                                                                            | \`number\`                                 | \`8\`         |
| \`popover_mode\` | \`popover_mode\` | The popover type the tooltip opens as. With 'auto', any click outside the tooltip closes it, including a click on its own trigger. Use 'manual' for a tooltip that must stay open through a click on its trigger, e.g. one that changes to "Copied". A 'manual' tooltip doesn't close on Escape. | \`"auto" \\| "manual"\`                     | \`'auto'\`    |
| \`position\`     | \`position\`     | Position of opened tooltip element relative to the trigger element.                                                                                                                                                                                                                              | \`"bottom" \\| "left" \\| "right" \\| "top"\` | \`'top'\`     |
| \`trigger_id\`   | \`trigger_id\`   | Target an external element to use as the trigger. When provided, hovering or focusing an element with a matching data-tooltip attribute value shows the tooltip.                                                                                                                                 | \`string\`                                 | \`undefined\` |
| \`width\`        | \`width\`        | Maximum width constraint for the tooltip in pixels. Defaults to 200px for readability.                                                                                                                                                                                                           | \`string\`                                 | \`'200px'\`   |


## Methods

### \`closeTooltip() => Promise<void>\`

Closes the tooltip.

#### Returns

Type: \`Promise<void>\`



### \`openTooltip() => Promise<void>\`

Opens the tooltip.

#### Returns

Type: \`Promise<void>\`




## Slots

| Slot                | Description                                                                |
| ------------------- | -------------------------------------------------------------------------- |
| \`"default"\`         | Content to go inside the tooltip                                           |
| \`"tooltip-trigger"\` | Shows the tooltip when hovered (only used when trigger_id is not provided) |


## Dependencies

### Used by

 - [at-chip-list](../at-chip-list)
 - [at-column-manager](../table-components/at-column-manager)
 - [at-filter-form](../table-components/at-filter-form)
 - [at-form-label](../at-form-label)
 - [at-list-selector](../at-list-selector)
 - [at-menu-cell](../table-components/cell-components/at-menu-cell)
 - [at-multi-btn-cell](../table-components/cell-components/at-multi-btn-cell)
 - [at-progress-bar-cell](../table-components/cell-components/at-progress-bar-cell)
 - [at-prompt-message](../prompt-components/at-prompt-message)
 - [at-relative-time](../at-relative-time)
 - [at-reload-button](../at-reload-button)
 - [at-search](../at-search)
 - [at-status-bar](../at-status-bar)
 - [at-table-export-menu](../table-components/at-table-export-menu)
 - [at-table-filter-menu](../table-components/at-table-filter-menu)
 - [at-text-badge-cell](../table-components/cell-components/at-text-badge-cell)
 - [at-text-cell](../table-components/cell-components/at-text-cell)
 - [at-text-icon-cell](../table-components/cell-components/at-text-icon-cell)
 - [at-text-image-cell](../table-components/cell-components/at-text-image-cell)
 - [at-text-status-cell](../table-components/cell-components/at-text-status-cell)
 - [at-time-range](../at-time-range)
 - [at-title-subtitle-cell](../table-components/cell-components/at-title-subtitle-cell)
 - [at-tree](../at-tree)

### Graph
\`\`\`mermaid
graph TD;
  at-chip-list --> at-tooltip
  at-column-manager --> at-tooltip
  at-filter-form --> at-tooltip
  at-form-label --> at-tooltip
  at-list-selector --> at-tooltip
  at-menu-cell --> at-tooltip
  at-multi-btn-cell --> at-tooltip
  at-progress-bar-cell --> at-tooltip
  at-prompt-message --> at-tooltip
  at-relative-time --> at-tooltip
  at-reload-button --> at-tooltip
  at-search --> at-tooltip
  at-status-bar --> at-tooltip
  at-table-export-menu --> at-tooltip
  at-table-filter-menu --> at-tooltip
  at-text-badge-cell --> at-tooltip
  at-text-cell --> at-tooltip
  at-text-icon-cell --> at-tooltip
  at-text-image-cell --> at-tooltip
  at-text-status-cell --> at-tooltip
  at-time-range --> at-tooltip
  at-title-subtitle-cell --> at-tooltip
  at-tree --> at-tooltip
  style at-tooltip fill:#f9f,stroke:#333,stroke-width:4px
\`\`\`

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
`;function o(e){return t.jsxs(t.Fragment,{children:[t.jsx(l,{title:"Components/Tooltip"}),`
`,t.jsx(i,{md:r})]})}function d(e={}){const{wrapper:n}={...a(),...e.components};return n?t.jsx(n,{...e,children:t.jsx(o,{...e})}):o()}export{d as default};
