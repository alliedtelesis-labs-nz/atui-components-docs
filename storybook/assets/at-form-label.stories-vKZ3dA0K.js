const l=e=>`
<at-form-label
    for="${e.for??""}"
    label="${e.label??""}"
    info_text="${e.info_text??""}"
    hint_text="${e.hint_text??""}"
    ${e.required?"required":""}
></at-form-label>
`,i={title:"Components/Form Label"},t=l.bind({});t.args={for:"",label:"Label",info_text:"Info text",hint_text:"Hint text",required:!0};var r,a,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`args => \`
<at-form-label
    for="\${args.for ?? ''}"
    label="\${args.label ?? ''}"
    info_text="\${args.info_text ?? ''}"
    hint_text="\${args.hint_text ?? ''}"
    \${args.required ? 'required' : ''}
></at-form-label>
\``,...(o=(a=t.parameters)==null?void 0:a.docs)==null?void 0:o.source}}};const n=["Default"];export{t as Default,n as __namedExportsOrder,i as default};
