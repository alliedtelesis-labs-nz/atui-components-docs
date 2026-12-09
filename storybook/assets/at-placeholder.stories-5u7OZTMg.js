const s=e=>`
<at-placeholder
    placeholder_title="${e.message_title??""}"
    content="${e.content??""}"
    size="${e.size??""}"
    type="${e.type??"none"}"
    ${e.show_loading_spinner?"show_loading_spinner":""}
>
    <at-icon slot="icon" name="${e.icon??""}" />
    ${e.actions??""}
</at-placeholder>
`,S={title:"Components/Placeholder",argTypes:{size:{options:["xs","sm","md","lg"],control:{type:"radio"}},type:{options:["none","chart-no-data","no-data","no-results","no-access"],control:{type:"radio"}}}},t=s.bind({});t.args={message_title:"Placeholder title",content:"Placeholder content",icon:"home",size:"md",show_loading_spinner:!1,type:"none"};const a=s.bind({});a.args={message_title:"No data",content:"There is nothing to show here yet.",size:"md",type:"no-data"};const o=s.bind({});o.args={message_title:"No results found",content:"Try adjusting your search or filters.",size:"md",type:"no-results"};const n=s.bind({});n.args={message_title:"You cannot view these devices",content:"Ask an administrator for access to this site.",size:"md",type:"no-access"};const r=s.bind({});r.args={message_title:"No chart data",content:"No measurements were recorded for this period.",size:"md",type:"chart-no-data"};const i=s.bind({});i.args={message_title:"No conditions",content:"This rule matches every event of the chosen types in its scope.",size:"xs",type:"no-data",actions:'<at-button slot="actions" type="secondaryOutline" label="Add condition"><at-icon slot="icon" name="add"></at-icon></at-button>'};var c,l,d;t.parameters={...t.parameters,docs:{...(c=t.parameters)==null?void 0:c.docs,source:{originalSource:`args => \`
<at-placeholder
    placeholder_title="\${args.message_title ?? ''}"
    content="\${args.content ?? ''}"
    size="\${args.size ?? ''}"
    type="\${args.type ?? 'none'}"
    \${args.show_loading_spinner ? 'show_loading_spinner' : ''}
>
    <at-icon slot="icon" name="\${args.icon ?? ''}" />
    \${args.actions ?? ''}
</at-placeholder>
\``,...(d=(l=t.parameters)==null?void 0:l.docs)==null?void 0:d.source}}};var p,g,h;a.parameters={...a.parameters,docs:{...(p=a.parameters)==null?void 0:p.docs,source:{originalSource:`args => \`
<at-placeholder
    placeholder_title="\${args.message_title ?? ''}"
    content="\${args.content ?? ''}"
    size="\${args.size ?? ''}"
    type="\${args.type ?? 'none'}"
    \${args.show_loading_spinner ? 'show_loading_spinner' : ''}
>
    <at-icon slot="icon" name="\${args.icon ?? ''}" />
    \${args.actions ?? ''}
</at-placeholder>
\``,...(h=(g=a.parameters)==null?void 0:g.docs)==null?void 0:h.source}}};var m,_,$;o.parameters={...o.parameters,docs:{...(m=o.parameters)==null?void 0:m.docs,source:{originalSource:`args => \`
<at-placeholder
    placeholder_title="\${args.message_title ?? ''}"
    content="\${args.content ?? ''}"
    size="\${args.size ?? ''}"
    type="\${args.type ?? 'none'}"
    \${args.show_loading_spinner ? 'show_loading_spinner' : ''}
>
    <at-icon slot="icon" name="\${args.icon ?? ''}" />
    \${args.actions ?? ''}
</at-placeholder>
\``,...($=(_=o.parameters)==null?void 0:_.docs)==null?void 0:$.source}}};var u,y,z;n.parameters={...n.parameters,docs:{...(u=n.parameters)==null?void 0:u.docs,source:{originalSource:`args => \`
<at-placeholder
    placeholder_title="\${args.message_title ?? ''}"
    content="\${args.content ?? ''}"
    size="\${args.size ?? ''}"
    type="\${args.type ?? 'none'}"
    \${args.show_loading_spinner ? 'show_loading_spinner' : ''}
>
    <at-icon slot="icon" name="\${args.icon ?? ''}" />
    \${args.actions ?? ''}
</at-placeholder>
\``,...(z=(y=n.parameters)==null?void 0:y.docs)==null?void 0:z.source}}};var w,N,b;r.parameters={...r.parameters,docs:{...(w=r.parameters)==null?void 0:w.docs,source:{originalSource:`args => \`
<at-placeholder
    placeholder_title="\${args.message_title ?? ''}"
    content="\${args.content ?? ''}"
    size="\${args.size ?? ''}"
    type="\${args.type ?? 'none'}"
    \${args.show_loading_spinner ? 'show_loading_spinner' : ''}
>
    <at-icon slot="icon" name="\${args.icon ?? ''}" />
    \${args.actions ?? ''}
</at-placeholder>
\``,...(b=(N=r.parameters)==null?void 0:N.docs)==null?void 0:b.source}}};var f,A,D;i.parameters={...i.parameters,docs:{...(f=i.parameters)==null?void 0:f.docs,source:{originalSource:`args => \`
<at-placeholder
    placeholder_title="\${args.message_title ?? ''}"
    content="\${args.content ?? ''}"
    size="\${args.size ?? ''}"
    type="\${args.type ?? 'none'}"
    \${args.show_loading_spinner ? 'show_loading_spinner' : ''}
>
    <at-icon slot="icon" name="\${args.icon ?? ''}" />
    \${args.actions ?? ''}
</at-placeholder>
\``,...(D=(A=i.parameters)==null?void 0:A.docs)==null?void 0:D.source}}};const T=["Default","NoData","NoResults","NoAccess","ChartNoData","XsWithAction"];export{r as ChartNoData,t as Default,n as NoAccess,a as NoData,o as NoResults,i as XsWithAction,T as __namedExportsOrder,S as default};
