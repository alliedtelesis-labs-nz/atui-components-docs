const c=a=>`
<at-table page_size=${a.page_size}></at-table>
<script type="module">
import { defineCustomElement as defineTable } from './components/at-table.js';
import { AtTextBadgeCell, defineCustomElement as defineTextBadgeCell } from './components/at-text-badge-cell.js';
defineTable();
defineTextBadgeCell();
document.querySelector('at-table').table_data = ${JSON.stringify(a.table_data,null,4)}
document.querySelector('at-table').col_defs = ${JSON.stringify(a.col_defs,null,4).replace(/("?\*\*\*"?)|(\\)/g,"")}
document.querySelector('at-table')
    .createGrid()
    .then((api) => document.querySelector('at-table-actions').ag_grid = api)
<\/script>
`,i={title:"Components/Table Components/Cell Components/Text Badge Cell"},e=c.bind({});e.args={col_defs:[{flex:1,field:"col_one",colId:"col_one",sortable:!1,headerName:"Text with Badge Cell",cellRenderer:"***AtTextBadgeCell***",cellRendererParams:{text:"***(data) => data.col_one.text***",badgeText:"***(data) => data.col_one.badgeText***",badgeType:"info",generateTooltip:"***(params) => `tooltip: ${params.data.col_one.text}`***",generateBadgeTooltip:'***(params) => `tooltip: ${params.data["col_one"].badgeText}`***'}}],table_data:{items:[{_id:"1",col_one:{text:"Text",badgeText:"badgeText"}}],total:1},page_size:10};const t=c.bind({});t.args={...e.args,col_defs:[{flex:1,field:"col_one",colId:"col_one",sortable:!1,headerName:"Site",cellRenderer:"***AtTextBadgeCell***",cellRendererParams:{text:"***(data) => data.col_one.text***",badgeText:"***(data) => data.col_one.badgeText***",badgeType:"default",isLink:!0,click:"***(params) => alert(`Link clicked: ${params.data.col_one.text}`)***"}}],table_data:{items:[{_id:"1",col_one:{text:"Head office",badgeText:"Default"}},{_id:"2",col_one:{text:"Warehouse",badgeText:""}}],total:2}};var l,o,n;e.parameters={...e.parameters,docs:{...(l=e.parameters)==null?void 0:l.docs,source:{originalSource:`args => \`
<at-table page_size=\${args.page_size}></at-table>
<script type="module">
import { defineCustomElement as defineTable } from './components/at-table.js';
import { AtTextBadgeCell, defineCustomElement as defineTextBadgeCell } from './components/at-text-badge-cell.js';
defineTable();
defineTextBadgeCell();
document.querySelector('at-table').table_data = \${JSON.stringify(args.table_data, null, 4)}
document.querySelector('at-table').col_defs = \${JSON.stringify(args.col_defs, null, 4).replace(/("?\\*\\*\\*"?)|(\\\\)/g, '')}
document.querySelector('at-table')
    .createGrid()
    .then((api) => document.querySelector('at-table-actions').ag_grid = api)
<\/script>
\``,...(n=(o=e.parameters)==null?void 0:o.docs)==null?void 0:n.source}}};var r,d,s;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`args => \`
<at-table page_size=\${args.page_size}></at-table>
<script type="module">
import { defineCustomElement as defineTable } from './components/at-table.js';
import { AtTextBadgeCell, defineCustomElement as defineTextBadgeCell } from './components/at-text-badge-cell.js';
defineTable();
defineTextBadgeCell();
document.querySelector('at-table').table_data = \${JSON.stringify(args.table_data, null, 4)}
document.querySelector('at-table').col_defs = \${JSON.stringify(args.col_defs, null, 4).replace(/("?\\*\\*\\*"?)|(\\\\)/g, '')}
document.querySelector('at-table')
    .createGrid()
    .then((api) => document.querySelector('at-table-actions').ag_grid = api)
<\/script>
\``,...(s=(d=t.parameters)==null?void 0:d.docs)==null?void 0:s.source}}};const m=["Default","Link"];export{e as Default,t as Link,m as __namedExportsOrder,i as default};
