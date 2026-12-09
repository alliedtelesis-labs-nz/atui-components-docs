import{j as t,M as i}from"./index-CifEfP0V.js";import{useMDXComponents as o}from"./index-vW3r_Nwx.js";import{at as r}from"./MermaidMarkdown-w-D6ng9e.js";import"./iframe-DLkWuw4s.js";import"./index-DGnb9v-d.js";import"./index-DrFu-skq.js";const m=`# at-time-range

<!-- Auto Generated Below -->


## Properties

| Property               | Attribute              | Description                                                                                                                                                                      | Type                                                                              | Default                                                                                            |
| ---------------------- | ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| \`custom_error_message\` | \`custom_error_message\` | Custom error message to show when an invalid time is inputted.                                                                                                                   | \`any\`                                                                             | \`null\`                                                                                             |
| \`enable_range_limit\`   | \`enable_range_limit\`   | Enable range limit setting. If set to false, use Jan 1, 1985 as the lower limit of time range, ignoring the value of range limit.                                                | \`boolean\`                                                                         | \`true\`                                                                                             |
| \`enable_relative_time\` | \`enable_relative_time\` | Enable relative time selection.                                                                                                                                                  | \`boolean\`                                                                         | \`true\`                                                                                             |
| \`min_seconds\`          | \`min_seconds\`          | Shortest range, in seconds, that can be selected, whether relative or absolute. When unset, a relative range must be at least 5 minutes and an absolute range at least 1 minute. | \`number\`                                                                          | \`undefined\`                                                                                        |
| \`presets\`              | --                     | Define the presets for the relative time ranges. Presets longer than the range limit or shorter than min_seconds are not shown.                                                  | \`AtTimePresets[]\`                                                                 | \`[...AT_DEFAULT_TIME_PRESETS]\`                                                                     |
| \`range_limit\`          | \`range_limit\`          | Lower limit of the time range.                                                                                                                                                   | \`number\`                                                                          | \`7\`                                                                                                |
| \`selected_time_range\`  | --                     | Selected time range.                                                                                                                                                             | \`AtISelectedTimeRange \\| { selected: TimeRangeDisplay.ALL; custom?: undefined; }\` | \`{         selected: {             unit: AtTimeUnit.HOURS,             value: 1,         },     }\` |
| \`show_all_time\`        | \`show_all_time\`        | Enable all time selection.                                                                                                                                                       | \`boolean\`                                                                         | \`false\`                                                                                            |


## Events

| Event            | Description                                                       | Type                                                                                           |
| ---------------- | ----------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| \`atuiTimeChange\` | Emits an event containing the selected time range when it changes | \`CustomEvent<AtISelectedTimeRange \\| { selected: TimeRangeDisplay.ALL; custom?: undefined; }>\` |


## Dependencies

### Depends on

- [at-tooltip](../at-tooltip)
- [at-button-group](../at-button-group)
- [at-button-group-option](../at-button-group/at-button-group-option)
- [at-icon](../at-icon)
- [at-menu](../at-menu)
- [at-time-with-unit](at-time-with-unit)
- [at-custom-time-range](at-custom-time-range)

### Graph
\`\`\`mermaid
graph TD;
  at-time-range --> at-tooltip
  at-time-range --> at-button-group
  at-time-range --> at-button-group-option
  at-time-range --> at-icon
  at-time-range --> at-menu
  at-time-range --> at-time-with-unit
  at-time-range --> at-custom-time-range
  at-button-group --> at-button-group-option
  at-button-group --> at-icon
  at-button-group --> at-form-label
  at-form-label --> at-tooltip
  at-form-label --> at-icon
  at-time-with-unit --> at-input-numeric
  at-time-with-unit --> at-select
  at-time-with-unit --> at-button
  at-input-numeric --> at-form-label
  at-input-numeric --> at-button
  at-input-numeric --> at-icon
  at-button --> at-loading
  at-select --> at-menu
  at-select --> at-form-label
  at-select --> at-button
  at-select --> at-icon
  at-select --> at-select-option
  at-select --> at-select-group
  at-custom-time-range --> at-input-date
  at-custom-time-range --> at-input-time
  at-custom-time-range --> at-toggle-switch
  at-custom-time-range --> at-button
  at-input-date --> at-form-label
  at-input-time --> at-form-label
  at-toggle-switch --> at-form-label
  at-toggle-switch --> at-icon
  style at-time-range fill:#f9f,stroke:#333,stroke-width:4px
\`\`\`

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
`;function a(e){return t.jsxs(t.Fragment,{children:[t.jsx(i,{title:"Components/Time Range"}),`
`,t.jsx(r,{md:m})]})}function b(e={}){const{wrapper:n}={...o(),...e.components};return n?t.jsx(n,{...e,children:t.jsx(a,{...e})}):a()}export{b as default};
