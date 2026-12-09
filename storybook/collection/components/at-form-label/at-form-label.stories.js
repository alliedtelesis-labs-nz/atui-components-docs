const Template = (args) => `
<at-form-label
    for="${args.for ?? ''}"
    label="${args.label ?? ''}"
    info_text="${args.info_text ?? ''}"
    hint_text="${args.hint_text ?? ''}"
    ${args.required ? 'required' : ''}
></at-form-label>
`;
export default {
    title: 'Components/Form Label',
};
export const Default = Template.bind({});
Default.args = {
    for: '',
    label: 'Label',
    info_text: 'Info text',
    hint_text: 'Hint text',
    required: true,
};
