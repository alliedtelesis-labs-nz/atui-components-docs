export default {
    title: 'Components/Progress Bar',
    component: 'at-progress-bar',
    argTypes: {
        size: { options: ['sm', 'lg'], control: 'select' },
        mode: { options: ['determinate', 'indeterminate'], control: 'select' },
        type: {
            options: ['info', 'success', 'warning', 'error'],
            control: 'select',
        },
        status: {
            options: ['good', 'warning', 'bad', 'unreachable'],
            control: 'select',
        },
        percentage: { control: { type: 'number', min: 0, max: 100 } },
    },
};
const Template = (args) => `
    <at-progress-bar
        percentage="${args.percentage}"
        size="${args.size}"
        mode="${args.mode}"
        type="${args.type}"
        ${args.status ? `status="${args.status}"` : ''}
    ></at-progress-bar>
`;
export const Default = Template.bind({});
Default.args = {
    percentage: 50,
    size: 'sm',
    mode: 'determinate',
    type: 'info',
};
export const HealthStatus = () => `
    <div style="display: flex; flex-direction: column; gap: 16px; width: 320px;">
        <at-progress-bar percentage="35" status="good" aria_label="Good"></at-progress-bar>
        <at-progress-bar percentage="72" status="warning" aria_label="Warning"></at-progress-bar>
        <at-progress-bar percentage="91" status="bad" aria_label="Bad"></at-progress-bar>
        <at-progress-bar percentage="50" status="unreachable" aria_label="Unreachable"></at-progress-bar>
    </div>
`;
