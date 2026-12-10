const c=e=>`
<at-select
    label="${e.label??""}"
    hint_text="${e.hint_text??""}"
    info_text="${e.info_text??""}"
    error_text="${e.error_text??""}"
    placeholder="${e.placeholder??""}"
    value="${e.value??""}"
    ${e.grouped?"grouped":""}
    ${e.required?"required":""}
    ${e.readonly?"readonly":""}
    ${e.invalid?"invalid":""}
    ${e.disabled?"disabled":""}
    ${e.clearable_search?"clearable_search":""}
    ${e.clearable?"clearable":""}
    ${e.typeahead?"typeahead":""}

/>
<script>
document.querySelector('at-select').options = ${JSON.stringify(e.options??[],null,4)};
document.querySelector('at-select').option_groups = ${JSON.stringify(e.option_groups??[],null,4)};
<\/script>
    `,H={title:"Components/Select"},a=c.bind({});a.args={options:[{key:"one",value:"one",disabled:!1},{key:"two",value:"two",disabled:!1},{key:"three",value:"three",disabled:!1},{key:"four",value:"four",disabled:!1}],label:"Input Label",hint_text:"Hint Text",info_text:"Info Text",error_text:"Error text",placeholder:"Placeholder",value:"",group_by:"",grouped:!1,invalid:!1,required:!0,clearable_search:!1,clearable:!0,disabled:!1,readonly:!1,typeahead:!0};const r=c.bind({});r.args={option_groups:[{title:"group 1",subgroup:[{key:"one",value:"one"},{key:"two",value:"two"}]},{title:"group 2",subgroup:[{key:"three",value:"three"},{key:"four",value:"four"}]}],label:"Input Label",hint_text:"Hint Text",info_text:"Info Text",error_text:"Error text",placeholder:"Placeholder",value:"",invalid:!1,required:!0,clearable:!0,disabled:!1,readonly:!1,typeahead:!0};const t=c.bind({});t.storyName="No Typeahead";t.args={...a.args,label:"Input Label (no typeahead)",hint_text:"Enter, Space or Down Arrow opens the list",typeahead:!1};const l=c.bind({});l.storyName="With Option Hints";l.args={...a.args,options:[{value:"node-down",label:"Node down",hint_text:"device.node.down"},{value:"node-up",label:"Node up",hint_text:"device.node.up"},{value:"link-down",label:"Link down",hint_text:"device.link.down"}],label:"Event type",hint_text:"The option hint shows in the menu only; search matches the label",error_text:"",required:!1};const o=c.bind({});o.storyName="Grouped, No Typeahead";o.args={...r.args,label:"Input Label (grouped, no typeahead)",hint_text:"Grouped options without a search field",typeahead:!1};const T=()=>`
<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px;">
    <at-form-label label="License tier"></at-form-label>
    <at-form-label label="Action"></at-form-label>
    <at-select aria_label="License tier" placeholder="Any tier"></at-select>
    <at-select aria_label="Action" placeholder="Any action"></at-select>
</div>
<script>
const tiers = [
    { key: 'Standard', value: 'standard' },
    { key: 'Advanced', value: 'advanced' },
];
const actions = [
    { key: 'Allocated', value: 'allocated' },
    { key: 'Released', value: 'released' },
];
document.querySelectorAll('at-select')[0].options = tiers;
document.querySelectorAll('at-select')[1].options = actions;
<\/script>
`,s=T.bind({});s.storyName="Shared Column Header";s.parameters={docs:{description:{story:"In a filter row or table-style row the visible label lives in a shared column header, so `label` is left unset and `aria_label` supplies the accessible name instead."}}};const J=()=>`
<at-select
    id="combobox-story"
    label="Company"
    info_text="Pick a company or type a hex ID, e.g. 0x0499"
    placeholder="Search a company or type a hex ID"
    typeahead
    clearable
    allow_custom
></at-select>
<script>
document.getElementById('combobox-story').options = [
    { value: '0x004C', label: 'Apple (0x004C)' },
    { value: '0x0059', label: 'Nordic Semiconductor (0x0059)' },
    { value: '0x0087', label: 'Fitbit (0x0087)' },
    { value: '0x02D0', label: 'Kontakt.io (0x02D0)' },
    { value: '0x02E5', label: 'Espressif (0x02E5)' },
];
<\/script>
`,n=J.bind({});n.storyName="Combobox";n.parameters={docs:{description:{story:"With `allow_custom` the dropdown offers the search text as an entry when no option carries it, and the input then shows that value verbatim. Use it where the option list is a convenience rather than the full set of legal values."}}};const D=()=>`
<at-select
    id="large-list-story"
    label="Company"
    placeholder="Search a company or type a hex ID"
    typeahead
    clearable
    allow_custom
></at-select>
<script>
document.getElementById('large-list-story').options = Array.from(
    { length: 2000 },
    (_, i) => {
        const hex = '0x' + i.toString(16).toUpperCase().padStart(4, '0');
        return { value: hex, label: 'Company ' + i + ' (' + hex + ')' };
    },
);
document.getElementById('large-list-story').max_rendered_options = 50;
document.getElementById('large-list-story').search_debounce_ms = 150;
<\/script>
`,i=D.bind({});i.storyName="Large List";i.parameters={docs:{description:{story:"Two thousand options with `max_rendered_options` at 50 and `search_debounce_ms` at 150. Only the capped matches are rendered; the remainder is summarised in a trailing row so the count is never hidden. Listen for `atuiSearchChange` to replace `options` from a lazily loaded or server-backed source."}}};var d,p,u;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`args => \`
<at-select
    label="\${args.label ?? ''}"
    hint_text="\${args.hint_text ?? ''}"
    info_text="\${args.info_text ?? ''}"
    error_text="\${args.error_text ?? ''}"
    placeholder="\${args.placeholder ?? ''}"
    value="\${args.value ?? ''}"
    \${args.grouped ? 'grouped' : ''}
    \${args.required ? 'required' : ''}
    \${args.readonly ? 'readonly' : ''}
    \${args.invalid ? 'invalid' : ''}
    \${args.disabled ? 'disabled' : ''}
    \${args.clearable_search ? 'clearable_search' : ''}
    \${args.clearable ? 'clearable' : ''}
    \${args.typeahead ? 'typeahead' : ''}

/>
<script>
document.querySelector('at-select').options = \${JSON.stringify(args.options ?? [], null, 4)};
document.querySelector('at-select').option_groups = \${JSON.stringify(args.option_groups ?? [], null, 4)};
<\/script>
    \``,...(u=(p=a.parameters)==null?void 0:p.docs)==null?void 0:u.source}}};var g,h,y;r.parameters={...r.parameters,docs:{...(g=r.parameters)==null?void 0:g.docs,source:{originalSource:`args => \`
<at-select
    label="\${args.label ?? ''}"
    hint_text="\${args.hint_text ?? ''}"
    info_text="\${args.info_text ?? ''}"
    error_text="\${args.error_text ?? ''}"
    placeholder="\${args.placeholder ?? ''}"
    value="\${args.value ?? ''}"
    \${args.grouped ? 'grouped' : ''}
    \${args.required ? 'required' : ''}
    \${args.readonly ? 'readonly' : ''}
    \${args.invalid ? 'invalid' : ''}
    \${args.disabled ? 'disabled' : ''}
    \${args.clearable_search ? 'clearable_search' : ''}
    \${args.clearable ? 'clearable' : ''}
    \${args.typeahead ? 'typeahead' : ''}

/>
<script>
document.querySelector('at-select').options = \${JSON.stringify(args.options ?? [], null, 4)};
document.querySelector('at-select').option_groups = \${JSON.stringify(args.option_groups ?? [], null, 4)};
<\/script>
    \``,...(y=(h=r.parameters)==null?void 0:h.docs)==null?void 0:y.source}}};var b,m,x;t.parameters={...t.parameters,docs:{...(b=t.parameters)==null?void 0:b.docs,source:{originalSource:`args => \`
<at-select
    label="\${args.label ?? ''}"
    hint_text="\${args.hint_text ?? ''}"
    info_text="\${args.info_text ?? ''}"
    error_text="\${args.error_text ?? ''}"
    placeholder="\${args.placeholder ?? ''}"
    value="\${args.value ?? ''}"
    \${args.grouped ? 'grouped' : ''}
    \${args.required ? 'required' : ''}
    \${args.readonly ? 'readonly' : ''}
    \${args.invalid ? 'invalid' : ''}
    \${args.disabled ? 'disabled' : ''}
    \${args.clearable_search ? 'clearable_search' : ''}
    \${args.clearable ? 'clearable' : ''}
    \${args.typeahead ? 'typeahead' : ''}

/>
<script>
document.querySelector('at-select').options = \${JSON.stringify(args.options ?? [], null, 4)};
document.querySelector('at-select').option_groups = \${JSON.stringify(args.option_groups ?? [], null, 4)};
<\/script>
    \``,...(x=(m=t.parameters)==null?void 0:m.docs)==null?void 0:x.source}}};var _,$,v;l.parameters={...l.parameters,docs:{...(_=l.parameters)==null?void 0:_.docs,source:{originalSource:`args => \`
<at-select
    label="\${args.label ?? ''}"
    hint_text="\${args.hint_text ?? ''}"
    info_text="\${args.info_text ?? ''}"
    error_text="\${args.error_text ?? ''}"
    placeholder="\${args.placeholder ?? ''}"
    value="\${args.value ?? ''}"
    \${args.grouped ? 'grouped' : ''}
    \${args.required ? 'required' : ''}
    \${args.readonly ? 'readonly' : ''}
    \${args.invalid ? 'invalid' : ''}
    \${args.disabled ? 'disabled' : ''}
    \${args.clearable_search ? 'clearable_search' : ''}
    \${args.clearable ? 'clearable' : ''}
    \${args.typeahead ? 'typeahead' : ''}

/>
<script>
document.querySelector('at-select').options = \${JSON.stringify(args.options ?? [], null, 4)};
document.querySelector('at-select').option_groups = \${JSON.stringify(args.option_groups ?? [], null, 4)};
<\/script>
    \``,...(v=($=l.parameters)==null?void 0:$.docs)==null?void 0:v.source}}};var f,S,q;o.parameters={...o.parameters,docs:{...(f=o.parameters)==null?void 0:f.docs,source:{originalSource:`args => \`
<at-select
    label="\${args.label ?? ''}"
    hint_text="\${args.hint_text ?? ''}"
    info_text="\${args.info_text ?? ''}"
    error_text="\${args.error_text ?? ''}"
    placeholder="\${args.placeholder ?? ''}"
    value="\${args.value ?? ''}"
    \${args.grouped ? 'grouped' : ''}
    \${args.required ? 'required' : ''}
    \${args.readonly ? 'readonly' : ''}
    \${args.invalid ? 'invalid' : ''}
    \${args.disabled ? 'disabled' : ''}
    \${args.clearable_search ? 'clearable_search' : ''}
    \${args.clearable ? 'clearable' : ''}
    \${args.typeahead ? 'typeahead' : ''}

/>
<script>
document.querySelector('at-select').options = \${JSON.stringify(args.options ?? [], null, 4)};
document.querySelector('at-select').option_groups = \${JSON.stringify(args.option_groups ?? [], null, 4)};
<\/script>
    \``,...(q=(S=o.parameters)==null?void 0:S.docs)==null?void 0:q.source}}};var w,N,k;s.parameters={...s.parameters,docs:{...(w=s.parameters)==null?void 0:w.docs,source:{originalSource:`() => \`
<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px;">
    <at-form-label label="License tier"></at-form-label>
    <at-form-label label="Action"></at-form-label>
    <at-select aria_label="License tier" placeholder="Any tier"></at-select>
    <at-select aria_label="Action" placeholder="Any action"></at-select>
</div>
<script>
const tiers = [
    { key: 'Standard', value: 'standard' },
    { key: 'Advanced', value: 'advanced' },
];
const actions = [
    { key: 'Allocated', value: 'allocated' },
    { key: 'Released', value: 'released' },
];
document.querySelectorAll('at-select')[0].options = tiers;
document.querySelectorAll('at-select')[1].options = actions;
<\/script>
\``,...(k=(N=s.parameters)==null?void 0:N.docs)==null?void 0:k.source}}};var C,A,I;n.parameters={...n.parameters,docs:{...(C=n.parameters)==null?void 0:C.docs,source:{originalSource:`() => \`
<at-select
    id="combobox-story"
    label="Company"
    info_text="Pick a company or type a hex ID, e.g. 0x0499"
    placeholder="Search a company or type a hex ID"
    typeahead
    clearable
    allow_custom
></at-select>
<script>
document.getElementById('combobox-story').options = [
    { value: '0x004C', label: 'Apple (0x004C)' },
    { value: '0x0059', label: 'Nordic Semiconductor (0x0059)' },
    { value: '0x0087', label: 'Fitbit (0x0087)' },
    { value: '0x02D0', label: 'Kontakt.io (0x02D0)' },
    { value: '0x02E5', label: 'Espressif (0x02E5)' },
];
<\/script>
\``,...(I=(A=n.parameters)==null?void 0:A.docs)==null?void 0:I.source}}};var E,L,O;i.parameters={...i.parameters,docs:{...(E=i.parameters)==null?void 0:E.docs,source:{originalSource:`() => \`
<at-select
    id="large-list-story"
    label="Company"
    placeholder="Search a company or type a hex ID"
    typeahead
    clearable
    allow_custom
></at-select>
<script>
document.getElementById('large-list-story').options = Array.from(
    { length: 2000 },
    (_, i) => {
        const hex = '0x' + i.toString(16).toUpperCase().padStart(4, '0');
        return { value: hex, label: 'Company ' + i + ' (' + hex + ')' };
    },
);
document.getElementById('large-list-story').max_rendered_options = 50;
document.getElementById('large-list-story').search_debounce_ms = 150;
<\/script>
\``,...(O=(L=i.parameters)==null?void 0:L.docs)==null?void 0:O.source}}};const B=["Primary","Grouped","NoTypeahead","WithOptionHints","GroupedNoTypeahead","SharedColumnHeader","Combobox","LargeList"];export{n as Combobox,r as Grouped,o as GroupedNoTypeahead,i as LargeList,t as NoTypeahead,a as Primary,s as SharedColumnHeader,l as WithOptionHints,B as __namedExportsOrder,H as default};
