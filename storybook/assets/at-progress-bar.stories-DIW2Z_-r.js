const w={title:"Components/Progress Bar",component:"at-progress-bar",argTypes:{size:{options:["sm","lg"],control:"select"},mode:{options:["determinate","indeterminate"],control:"select"},type:{options:["info","success","warning","error"],control:"select"},status:{options:["good","warning","bad","unreachable"],control:"select"},percentage:{control:{type:"number",min:0,max:100}},steps:{control:{type:"number",min:0,max:10}},current_step:{control:{type:"number",min:0,max:10}}}},f=e=>`
    <at-progress-bar
        percentage="${e.percentage}"
        size="${e.size}"
        mode="${e.mode}"
        type="${e.type}"
        ${e.status?`status="${e.status}"`:""}
    ></at-progress-bar>
`,r=f.bind({});r.args={percentage:50,size:"sm",mode:"determinate",type:"info"};const n=e=>`
    <at-progress-bar
        steps="${e.steps}"
        current_step="${e.current_step}"
        size="${e.size}"
        type="${e.type}"
        aria_label="Firmware update"
    ></at-progress-bar>
`,s=n.bind({});s.args={steps:3,current_step:2,size:"sm",type:"info"};const a=n.bind({});a.args={steps:3,current_step:2,size:"sm",type:"error"};const t=n.bind({});t.args={steps:3,current_step:3,size:"sm",type:"success"};const p=()=>`
    <div style="display: flex; flex-direction: column; gap: 16px; width: 320px;">
        <at-progress-bar percentage="35" status="good" aria_label="Good"></at-progress-bar>
        <at-progress-bar percentage="72" status="warning" aria_label="Warning"></at-progress-bar>
        <at-progress-bar percentage="91" status="bad" aria_label="Bad"></at-progress-bar>
        <at-progress-bar percentage="50" status="unreachable" aria_label="Unreachable"></at-progress-bar>
    </div>
`;var o,c,i;r.parameters={...r.parameters,docs:{...(o=r.parameters)==null?void 0:o.docs,source:{originalSource:'args => `\n    <at-progress-bar\n        percentage="${args.percentage}"\n        size="${args.size}"\n        mode="${args.mode}"\n        type="${args.type}"\n        ${args.status ? `status="${args.status}"` : \'\'}\n    ></at-progress-bar>\n`',...(i=(c=r.parameters)==null?void 0:c.docs)==null?void 0:i.source}}};var g,l,u;s.parameters={...s.parameters,docs:{...(g=s.parameters)==null?void 0:g.docs,source:{originalSource:`args => \`
    <at-progress-bar
        steps="\${args.steps}"
        current_step="\${args.current_step}"
        size="\${args.size}"
        type="\${args.type}"
        aria_label="Firmware update"
    ></at-progress-bar>
\``,...(u=(l=s.parameters)==null?void 0:l.docs)==null?void 0:u.source}}};var d,b,m;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`args => \`
    <at-progress-bar
        steps="\${args.steps}"
        current_step="\${args.current_step}"
        size="\${args.size}"
        type="\${args.type}"
        aria_label="Firmware update"
    ></at-progress-bar>
\``,...(m=(b=a.parameters)==null?void 0:b.docs)==null?void 0:m.source}}};var $,_,y;t.parameters={...t.parameters,docs:{...($=t.parameters)==null?void 0:$.docs,source:{originalSource:`args => \`
    <at-progress-bar
        steps="\${args.steps}"
        current_step="\${args.current_step}"
        size="\${args.size}"
        type="\${args.type}"
        aria_label="Firmware update"
    ></at-progress-bar>
\``,...(y=(_=t.parameters)==null?void 0:_.docs)==null?void 0:y.source}}};var z,S,x;p.parameters={...p.parameters,docs:{...(z=p.parameters)==null?void 0:z.docs,source:{originalSource:`() => \`
    <div style="display: flex; flex-direction: column; gap: 16px; width: 320px;">
        <at-progress-bar percentage="35" status="good" aria_label="Good"></at-progress-bar>
        <at-progress-bar percentage="72" status="warning" aria_label="Warning"></at-progress-bar>
        <at-progress-bar percentage="91" status="bad" aria_label="Bad"></at-progress-bar>
        <at-progress-bar percentage="50" status="unreachable" aria_label="Unreachable"></at-progress-bar>
    </div>
\``,...(x=(S=p.parameters)==null?void 0:S.docs)==null?void 0:x.source}}};const h=["Default","Steps","StepFailed","StepsComplete","HealthStatus"];export{r as Default,p as HealthStatus,a as StepFailed,s as Steps,t as StepsComplete,h as __namedExportsOrder,w as default};
