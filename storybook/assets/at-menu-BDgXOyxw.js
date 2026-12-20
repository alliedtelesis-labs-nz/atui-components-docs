import{j as e,M as i}from"./index-B4u6RFSU.js";import{useMDXComponents as s}from"./index-DoPgcovi.js";import{at as r}from"./MermaidMarkdown-D1JdmK6b.js";import"./iframe-CVfKD9Um.js";import"./index-DGnb9v-d.js";import"./index-DrFu-skq.js";const a=`# at-menu

<!-- Auto Generated Below -->


## Properties

| Property        | Attribute       | Description                                                                                                                                                                                                                                                                                                                                                                                                    | Type                                     | Default         |
| --------------- | --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- | --------------- |
| \`align\`         | \`align\`         | Alignment of opened menu element relative to trigger element.                                                                                                                                                                                                                                                                                                                                                  | \`"end" \\| "start"\`                       | \`'start'\`       |
| \`autoclose\`     | \`autoclose\`     | Prevent closing of menu when options are selected. Used for multi-selection controls.                                                                                                                                                                                                                                                                                                                          | \`boolean\`                                | \`true\`          |
| \`disabled\`      | \`disabled\`      | Prevent opening menu                                                                                                                                                                                                                                                                                                                                                                                           | \`boolean\`                                | \`false\`         |
| \`is_persistent\` | \`is_persistent\` | Keep the menu open while the user interacts with the rest of the page. A persistent menu ignores outside clicks, focus leaving and item clicks, and opens or closes only from its trigger or the open/close/toggle methods. It follows its trigger when the trigger moves, where other menus close. It never takes focus when opened. Escape still closes it when focus is on the trigger or inside the panel. | \`boolean\`                                | \`false\`         |
| \`max_height\`    | \`max_height\`    | Maximum CSS height for menu (e.g., '300px', '50vh'). When provided, menu's max-height will be the minimum of the available viewport space and this value.                                                                                                                                                                                                                                                      | \`string\`                                 | \`undefined\`     |
| \`offset_x\`      | \`offset_x\`      | Menu's x offset from edge in pixels. Only applied for origin_x = 'start' \\| 'end'                                                                                                                                                                                                                                                                                                                              | \`number\`                                 | \`0\`             |
| \`offset_y\`      | \`offset_y\`      | Menu's y offset from edge in pixels. Only applied for origin_y = 'top' \\| 'bottom'                                                                                                                                                                                                                                                                                                                             | \`number\`                                 | \`0\`             |
| \`position\`      | \`position\`      | Position of opened menu element relative to the trigger element.                                                                                                                                                                                                                                                                                                                                               | \`"bottom" \\| "left" \\| "right" \\| "top"\` | \`'bottom'\`      |
| \`role\`          | \`role\`          | Close the menu when the user clicks within the menu panel. Default for single selection menus.                                                                                                                                                                                                                                                                                                                 | \`"listbox" \\| "menu" \\| "presentation"\`  | \`'menu'\`        |
| \`trigger\`       | \`trigger\`       | Event type that triggers the menu open state. Click or Hover. A click menu follows its trigger on a scroll and closes when the page moves the trigger any other way. A hover menu closes whenever its trigger moves, including on a scroll.                                                                                                                                                                    | \`"click" \\| "hover"\`                     | \`'click'\`       |
| \`trigger_id\`    | \`trigger_id\`    | Target an external element to use as the trigger. When provided, clicking an element wia matching data-menu attribute value will toggle the side panel.                                                                                                                                                                                                                                                        | \`string\`                                 | \`undefined\`     |
| \`width\`         | \`width\`         | String representing the 'width' style of the menu element ('NUMpx'). To fit menu to content use width="fit-content" - Avoid width='auto' or 'inherit' as this will result in 100% width.                                                                                                                                                                                                                       | \`string\`                                 | \`'fit-content'\` |


## Events

| Event                 | Description                                    | Type                   |
| --------------------- | ---------------------------------------------- | ---------------------- |
| \`atuiMenuStateChange\` | Emits an event containing the open menu state. | \`CustomEvent<boolean>\` |


## Methods

### \`closeMenu() => Promise<void>\`

Closes the dropdown menu.

#### Returns

Type: \`Promise<void>\`



### \`getIsOpen() => Promise<boolean>\`

Return the current menu open state

#### Returns

Type: \`Promise<boolean>\`



### \`openMenu() => Promise<void>\`

Opens the dropdown menu.

#### Returns

Type: \`Promise<void>\`



### \`toggleMenu() => Promise<void>\`

Toggles the dropdown menu's open state.

#### Returns

Type: \`Promise<void>\`




## Dependencies

### Used by

 - [at-column-manager](../table-components/at-column-manager)
 - [at-dashboard](../at-dashboard)
 - [at-menu-cell](../table-components/cell-components/at-menu-cell)
 - [at-multi-select](../at-multi-select)
 - [at-select](../at-select)
 - [at-sidebar-submenu](../at-sidebar/at-sidebar-submenu)
 - [at-table-export-menu](../table-components/at-table-export-menu)
 - [at-table-filter-menu](../table-components/at-table-filter-menu)
 - [at-time-range](../at-time-range)

### Graph
\`\`\`mermaid
graph TD;
  at-column-manager --> at-menu
  at-dashboard --> at-menu
  at-menu-cell --> at-menu
  at-multi-select --> at-menu
  at-select --> at-menu
  at-sidebar-submenu --> at-menu
  at-table-export-menu --> at-menu
  at-table-filter-menu --> at-menu
  at-time-range --> at-menu
  style at-menu fill:#f9f,stroke:#333,stroke-width:4px
\`\`\`

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
`;function o(n){return e.jsxs(e.Fragment,{children:[e.jsx(i,{title:"Components/Menu"}),`
`,e.jsx(r,{md:a})]})}function h(n={}){const{wrapper:t}={...s(),...n.components};return t?e.jsx(t,{...n,children:e.jsx(o,{...n})}):o()}export{h as default};
