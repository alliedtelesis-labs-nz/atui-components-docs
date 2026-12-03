const i={title:"Components/Progress Bar",component:"at-progress-bar",argTypes:{size:{options:["sm","lg"],control:"select"},mode:{options:["determinate","indeterminate"],control:"select"},type:{options:["info","success","warning","error"],control:"select"},status:{options:["good","warning","bad","unreachable"],control:"select"},percentage:{control:{type:"number",min:0,max:100}}}},c=e=>`
    <at-progress-bar
        percentage="${e.percentage}"
        size="${e.size}"
        mode="${e.mode}"
        type="${e.type}"
        ${e.status?`status="${e.status}"`:""}
    ></at-progress-bar>
`,a=c.bind({});a.args={percentage:50,size:"sm",mode:"determinate",type:"info"};const r=()=>`
    <div style="display: flex; flex-direction: column; gap: 16px; width: 320px;">
        <at-progress-bar percentage="35" status="good" aria_label="Good"></at-progress-bar>
        <at-progress-bar percentage="72" status="warning" aria_label="Warning"></at-progress-bar>
        <at-progress-bar percentage="91" status="bad" aria_label="Bad"></at-progress-bar>
        <at-progress-bar percentage="50" status="unreachable" aria_label="Unreachable"></at-progress-bar>
    </div>
`;var s,t,o;a.parameters={...a.parameters,docs:{...(s=a.parameters)==null?void 0:s.docs,source:{originalSource:'args => `\n    <at-progress-bar\n        percentage="${args.percentage}"\n        size="${args.size}"\n        mode="${args.mode}"\n        type="${args.type}"\n        ${args.status ? `status="${args.status}"` : \'\'}\n    ></at-progress-bar>\n`',...(o=(t=a.parameters)==null?void 0:t.docs)==null?void 0:o.source}}};var n,p,g;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`() => \`
    <div style="display: flex; flex-direction: column; gap: 16px; width: 320px;">
        <at-progress-bar percentage="35" status="good" aria_label="Good"></at-progress-bar>
        <at-progress-bar percentage="72" status="warning" aria_label="Warning"></at-progress-bar>
        <at-progress-bar percentage="91" status="bad" aria_label="Bad"></at-progress-bar>
        <at-progress-bar percentage="50" status="unreachable" aria_label="Unreachable"></at-progress-bar>
    </div>
\``,...(g=(p=r.parameters)==null?void 0:p.docs)==null?void 0:g.source}}};const l=["Default","HealthStatus"];export{a as Default,r as HealthStatus,l as __namedExportsOrder,i as default};
