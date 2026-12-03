const l=d=>`
<at-table page_size=${d.page_size}></at-table>
<script type="module">
import { defineCustomElement as defineTable } from './components/at-table.js';
import { AtProgressBarCell, defineCustomElement as defineProgressBarCell } from './components/at-progress-bar-cell.js';
defineTable();
defineProgressBarCell();
document.querySelector('at-table').table_data = ${JSON.stringify(d.table_data,null,4)}
document.querySelector('at-table').col_defs = ${JSON.stringify(d.col_defs,null,4).replace(/("?\*\*\*"?)|(\\)/g,"")}
document.querySelector('at-table')
    .createGrid()
    .then((api) => document.querySelector('at-table-actions').ag_grid = api)
<\/script>
`,I={title:"Components/Table Components/Cell Components/Progress Bar Cell"},o=l.bind({});o.args={col_defs:[{flex:1,field:"usage",colId:"usage",sortable:!1,headerName:"Usage",cellRenderer:"***AtProgressBarCell***",cellRendererParams:{used:"***(data) => data.usage.used***",total:"***(data) => data.usage.total***",generateTooltip:"***(params) => `${params.data.usage.used} of ${params.data.usage.total} devices consuming this license`***"}}],table_data:{items:[{_id:"1",usage:{used:10,total:25}},{_id:"2",usage:{used:18,total:20}},{_id:"3",usage:{used:2,total:10}},{_id:"4",usage:{used:0,total:50}}],total:4},page_size:10};const e=l.bind({});e.args={col_defs:[{flex:1,field:"license",colId:"license",sortable:!1,headerName:"License (invoice)",valueGetter:"***(params) => params.data['license']***"},{width:80,field:"tier",colId:"tier",sortable:!1,headerName:"Tier",valueGetter:"***(params) => params.data['tier']***"},{flex:1,field:"usage",colId:"usage",sortable:!1,headerName:"Usage",cellRenderer:"***AtProgressBarCell***",cellRendererParams:{used:"***(data) => data.usage.used***",total:"***(data) => data.usage.total***"}},{width:120,field:"used_avail",colId:"used_avail",sortable:!1,headerName:"Used / Avail",valueGetter:"***(params) => `${params.data.usage.used} / ${params.data.usage.total}`***"}],table_data:{items:[{_id:"1",license:"INV-20871",tier:"A",usage:{used:20,total:25}},{_id:"2",license:"INV-20872",tier:"B",usage:{used:15,total:15}},{_id:"3",license:"INV-20873",tier:"C",usage:{used:2,total:10}},{_id:"4",license:"INV-20874",tier:"D",usage:{used:22,total:20}}],total:4},page_size:10};const a=l.bind({});a.args={col_defs:[{flex:1,field:"usage",colId:"usage",sortable:!1,headerName:"Usage",cellRenderer:"***AtProgressBarCell***",cellRendererParams:{used:"***(data) => data.usage.used***",total:"***(data) => data.usage.total***",thresholds:{warning:60,error:80},size:"lg",label:"***(data) => `${data.usage.used} of ${data.usage.total}`***"}}],table_data:{items:[{_id:"1",usage:{used:5,total:25}},{_id:"2",usage:{used:16,total:25}},{_id:"3",usage:{used:22,total:25}}],total:3},page_size:10};const t=l.bind({});t.args={col_defs:[{flex:1,field:"usage",colId:"usage",sortable:!1,headerName:"Usage",cellRenderer:"***AtProgressBarCell***",cellRendererParams:{used:"***(data) => data.usage.used***",total:"***(data) => data.usage.total***",hideLabel:!0}}],table_data:{items:[{_id:"1",usage:{used:10,total:25}},{_id:"2",usage:{used:18,total:20}}],total:2},page_size:10};const s=l.bind({});s.args={col_defs:[{initialWidth:180,field:"devices",colId:"devices",sortable:!1,headerName:"Progress",cellRenderer:"***AtProgressBarCell***",cellRendererParams:{used:"***(data) => data.devices.updated***",total:"***(data) => data.devices.total***",barWidth:80,label:"***(data) => `${data.devices.updated} of ${data.devices.total}`***"}}],table_data:{items:[{_id:"1",devices:{updated:2,total:3}},{_id:"2",devices:{updated:12,total:120}},{_id:"3",devices:{updated:0,total:8}}],total:3},page_size:10};const r=l.bind({});r.args={col_defs:[{initialWidth:240,field:"device",colId:"device",sortable:!1,headerName:"Progress",cellRenderer:"***AtProgressBarCell***",cellRendererParams:{steps:3,barWidth:80,currentStep:"***(data) => data.device.step***",mapValueToType:"***(data) => data.device.type***",label:"***(data) => data.device.label***"}}],table_data:{items:[{_id:"1",device:{step:0,type:"info",label:"Not started"}},{_id:"2",device:{step:2,type:"info",label:"2 of 3 · Rebooting"}},{_id:"3",device:{step:2,type:"error",label:"Failed at Reboot"}},{_id:"4",device:{step:3,type:"success",label:"Updated"}}],total:4},page_size:10};var n,i,c;o.parameters={...o.parameters,docs:{...(n=o.parameters)==null?void 0:n.docs,source:{originalSource:`args => \`
<at-table page_size=\${args.page_size}></at-table>
<script type="module">
import { defineCustomElement as defineTable } from './components/at-table.js';
import { AtProgressBarCell, defineCustomElement as defineProgressBarCell } from './components/at-progress-bar-cell.js';
defineTable();
defineProgressBarCell();
document.querySelector('at-table').table_data = \${JSON.stringify(args.table_data, null, 4)}
document.querySelector('at-table').col_defs = \${JSON.stringify(args.col_defs, null, 4).replace(/("?\\*\\*\\*"?)|(\\\\)/g, '')}
document.querySelector('at-table')
    .createGrid()
    .then((api) => document.querySelector('at-table-actions').ag_grid = api)
<\/script>
\``,...(c=(i=o.parameters)==null?void 0:i.docs)==null?void 0:c.source}}};var u,p,m,g,b;e.parameters={...e.parameters,docs:{...(u=e.parameters)==null?void 0:u.docs,source:{originalSource:`args => \`
<at-table page_size=\${args.page_size}></at-table>
<script type="module">
import { defineCustomElement as defineTable } from './components/at-table.js';
import { AtProgressBarCell, defineCustomElement as defineProgressBarCell } from './components/at-progress-bar-cell.js';
defineTable();
defineProgressBarCell();
document.querySelector('at-table').table_data = \${JSON.stringify(args.table_data, null, 4)}
document.querySelector('at-table').col_defs = \${JSON.stringify(args.col_defs, null, 4).replace(/("?\\*\\*\\*"?)|(\\\\)/g, '')}
document.querySelector('at-table')
    .createGrid()
    .then((api) => document.querySelector('at-table-actions').ag_grid = api)
<\/script>
\``,...(m=(p=e.parameters)==null?void 0:p.docs)==null?void 0:m.source},description:{story:"The licensing Usage column: a bar per redeemed license, paired with a\nseparate `Used / Avail` text column. Tier-B is at 100% and Tier-D is over\nits limit, so both colour as at-risk.",...(b=(g=e.parameters)==null?void 0:g.docs)==null?void 0:b.description}}};var f,_,y,h,S;a.parameters={...a.parameters,docs:{...(f=a.parameters)==null?void 0:f.docs,source:{originalSource:`args => \`
<at-table page_size=\${args.page_size}></at-table>
<script type="module">
import { defineCustomElement as defineTable } from './components/at-table.js';
import { AtProgressBarCell, defineCustomElement as defineProgressBarCell } from './components/at-progress-bar-cell.js';
defineTable();
defineProgressBarCell();
document.querySelector('at-table').table_data = \${JSON.stringify(args.table_data, null, 4)}
document.querySelector('at-table').col_defs = \${JSON.stringify(args.col_defs, null, 4).replace(/("?\\*\\*\\*"?)|(\\\\)/g, '')}
document.querySelector('at-table')
    .createGrid()
    .then((api) => document.querySelector('at-table-actions').ag_grid = api)
<\/script>
\``,...(y=(_=a.parameters)==null?void 0:_.docs)==null?void 0:y.source},description:{story:"`thresholds` moves the warning/error breakpoints, and `label` replaces the\ndefault percentage with custom text.",...(S=(h=a.parameters)==null?void 0:h.docs)==null?void 0:S.description}}};var C,P,B,v,$;t.parameters={...t.parameters,docs:{...(C=t.parameters)==null?void 0:C.docs,source:{originalSource:`args => \`
<at-table page_size=\${args.page_size}></at-table>
<script type="module">
import { defineCustomElement as defineTable } from './components/at-table.js';
import { AtProgressBarCell, defineCustomElement as defineProgressBarCell } from './components/at-progress-bar-cell.js';
defineTable();
defineProgressBarCell();
document.querySelector('at-table').table_data = \${JSON.stringify(args.table_data, null, 4)}
document.querySelector('at-table').col_defs = \${JSON.stringify(args.col_defs, null, 4).replace(/("?\\*\\*\\*"?)|(\\\\)/g, '')}
document.querySelector('at-table')
    .createGrid()
    .then((api) => document.querySelector('at-table-actions').ag_grid = api)
<\/script>
\``,...(B=(P=t.parameters)==null?void 0:P.docs)==null?void 0:B.source},description:{story:"`hideLabel` drops the trailing percentage where an adjacent column already\ncarries the numbers.",...($=(v=t.parameters)==null?void 0:v.docs)==null?void 0:$.description}}};var q,N,T,z,A;s.parameters={...s.parameters,docs:{...(q=s.parameters)==null?void 0:q.docs,source:{originalSource:`args => \`
<at-table page_size=\${args.page_size}></at-table>
<script type="module">
import { defineCustomElement as defineTable } from './components/at-table.js';
import { AtProgressBarCell, defineCustomElement as defineProgressBarCell } from './components/at-progress-bar-cell.js';
defineTable();
defineProgressBarCell();
document.querySelector('at-table').table_data = \${JSON.stringify(args.table_data, null, 4)}
document.querySelector('at-table').col_defs = \${JSON.stringify(args.col_defs, null, 4).replace(/("?\\*\\*\\*"?)|(\\\\)/g, '')}
document.querySelector('at-table')
    .createGrid()
    .then((api) => document.querySelector('at-table-actions').ag_grid = api)
<\/script>
\``,...(T=(N=s.parameters)==null?void 0:N.docs)==null?void 0:T.source},description:{story:"`barWidth` fixes the bar's width so bars line up down the column, with a\nshort label of varying length beside each.",...(A=(z=s.parameters)==null?void 0:z.docs)==null?void 0:A.description}}};var O,j,E,R,J;r.parameters={...r.parameters,docs:{...(O=r.parameters)==null?void 0:O.docs,source:{originalSource:`args => \`
<at-table page_size=\${args.page_size}></at-table>
<script type="module">
import { defineCustomElement as defineTable } from './components/at-table.js';
import { AtProgressBarCell, defineCustomElement as defineProgressBarCell } from './components/at-progress-bar-cell.js';
defineTable();
defineProgressBarCell();
document.querySelector('at-table').table_data = \${JSON.stringify(args.table_data, null, 4)}
document.querySelector('at-table').col_defs = \${JSON.stringify(args.col_defs, null, 4).replace(/("?\\*\\*\\*"?)|(\\\\)/g, '')}
document.querySelector('at-table')
    .createGrid()
    .then((api) => document.querySelector('at-table-actions').ag_grid = api)
<\/script>
\``,...(E=(j=r.parameters)==null?void 0:j.docs)==null?void 0:E.source},description:{story:"`steps` and `currentStep` split each bar into stages, as a device moves through\nStage, Reboot and Verify. `mapValueToType` colours the current step, so a\nfailure shows at the step it happened on.",...(J=(R=r.parameters)==null?void 0:R.docs)==null?void 0:J.description}}};const x=["Default","LicenseUsage","CustomThresholdsAndLabel","BarOnly","FixedBarWidth","Steps"];export{t as BarOnly,a as CustomThresholdsAndLabel,o as Default,s as FixedBarWidth,e as LicenseUsage,r as Steps,x as __namedExportsOrder,I as default};
