const Template = (args) => `
<at-side-panel 
    panel_id="${args.panel_id ?? ''}"
    panel_subtitle="${args.panel_subtitle ?? ''}"
    panel_title="${args.panel_title ?? ''}"
    origin="${args.origin ?? ''}"
    size="${args.size ?? ''}"
    show_close_button=${args.show_close_button ? true : false}
    ${args.click_out_to_close ? 'click_out_to_close' : ''}
    ${args.hide_scrollbar ? 'hide_scrollbar' : ''}
>
    <at-message message_title="Sidepanel content" icon="preview" slot="content"></at-message>
</at-side-panel>
<at-button label="Open Sidepanel" onclick={document.querySelector("#${args.panel_id ?? ''}").showModal()} />
`;
const ExternalTriggerTemplate = (args) => `
<at-button id="${args.trigger_id}" label="${args.trigger_label || 'Open Side Panel'}" type="primary"></at-button>
<at-side-panel 
    panel_id="${args.panel_id}" 
    trigger_id="${args.trigger_id}"
    panel_title="${args.panel_title}"
    panel_subtitle="${args.panel_subtitle}"
    origin="${args.origin}"
    size="${args.size}"
>
    <div slot="content" style="padding: 2rem;">
        <h3>External Trigger Panel</h3>
        <p>This side panel was opened using an external trigger element!</p>
        <at-message message_title="Panel Content" icon="info" />
    </div>
</at-side-panel>
`;
const TableRowExampleTemplate = () => `
<table style="width: 100%; border-collapse: collapse;">
    <thead>
        <tr>
            <th style="border: 1px solid #ddd; padding: 8px;">Service</th>
            <th style="border: 1px solid #ddd; padding: 8px;">Status</th>
            <th style="border: 1px solid #ddd; padding: 8px;">Actions</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td style="border: 1px solid #ddd; padding: 8px;">Database Service</td>
            <td style="border: 1px solid #ddd; padding: 8px;">Running</td>
            <td style="border: 1px solid #ddd; padding: 8px;">
                <at-button id="service-config-1" label="Configure" type="primary" size="sm" style="margin-right: 8px;"></at-button>
            </td>
        </tr>
        <tr>
            <td style="border: 1px solid #ddd; padding: 8px;">Web Service</td>
            <td style="border: 1px solid #ddd; padding: 8px;">Stopped</td>
            <td style="border: 1px solid #ddd; padding: 8px;">
                <at-button id="service-config-2" label="Configure" type="primary" size="sm" style="margin-right: 8px;"></at-button>
            </td>
        </tr>
    </tbody>
</table>

<at-side-panel panel_id="panel-1" trigger_id="service-config-1" panel_title="Database Service Config" size="md">
    <div slot="content" style="padding: 2rem;">
        <h3>Database Configuration</h3>
        <p>Service ID: db-service-1</p>
        <p>Port: 5432</p>
        <p>Status: Running</p>
        <at-message message_title="Configuration saved successfully" icon="check" />
    </div>
</at-side-panel>

<at-side-panel panel_id="panel-2" trigger_id="service-config-2" panel_title="Web Service Config" size="md">
    <div slot="content" style="padding: 2rem;">
        <h3>Web Service Configuration</h3>
        <p>Service ID: web-service-1</p>
        <p>Port: 8080</p>
        <p>Status: Stopped</p>
        <at-message message_title="Service configuration panel" icon="settings" />
    </div>
</at-side-panel>
`;
export default {
    title: 'Components/Side Panel',
    argTypes: {
        size: {
            options: ['xs', 'sm', 'md', 'lg', 'xl'],
            control: { type: 'radio' },
        },
        origin: {
            options: ['left', 'right'],
            control: { type: 'radio' },
        },
    },
};
const FooterSlotTemplate = (args) => `
<at-button data-sidepanel="footer-panel" label="Open Sidepanel" type="primary"></at-button>
<at-side-panel
    trigger_id="footer-panel"
    panel_title="${args.panel_title ?? ''}"
    panel_subtitle="${args.panel_subtitle ?? ''}"
    size="${args.size ?? 'md'}"
>
    <at-input label="Name"></at-input>
    <at-input label="Description"></at-input>
    <div slot="footer" style="display: flex; align-items: center; justify-content: space-between; gap: 8px;">
        <at-button label="Delete" type="destructiveOutline"></at-button>
        <div style="display: flex; gap: 8px;">
            <at-button label="Cancel" type="secondaryOutline"></at-button>
            <at-button label="Save" type="primary"></at-button>
        </div>
    </div>
</at-side-panel>
`;
const FlushContentTemplate = (args) => `
<at-button data-sidepanel="flush-panel" label="Open Sidepanel" type="primary"></at-button>
<at-side-panel
    trigger_id="flush-panel"
    panel_title="${args.panel_title ?? ''}"
    size="${args.size ?? 'lg'}"
    padding="false"
>
    <div style="display: flex; flex-direction: column; gap: 16px; padding: 24px;">
        <h3 style="margin: 0;">Site summary</h3>
        <at-message message_title="This page component owns its own spacing" icon="info"></at-message>
    </div>
</at-side-panel>
`;
const UnsavedChangesTemplate = () => `
<at-button data-sidepanel="unsaved-panel-trigger" label="Edit site" type="primary"></at-button>
<at-side-panel
    id="unsaved-panel"
    trigger_id="unsaved-panel-trigger"
    panel_title="Edit site"
    panel_subtitle="Harbour Road"
    size="md"
>
    <at-input id="unsaved-panel-name" label="Name" value="Harbour Road"></at-input>
    <div slot="footer" class="flex justify-end gap-8">
        <at-button id="unsaved-panel-cancel" label="Cancel" type="secondaryOutline"></at-button>
        <at-button id="unsaved-panel-save" label="Save" type="primary"></at-button>
    </div>
</at-side-panel>
<at-dialog id="unsaved-panel-discard" role="alertdialog" close_backdrop="false">
    <at-card card_title="Discard unsaved changes" class="w-panel-md">
        <p class="text-sm">Your changes to the site are not saved. Discarding them cannot be undone.</p>
        <div slot="card-footer" class="flex justify-end gap-8">
            <at-button id="unsaved-panel-keep" label="Keep editing" type="secondaryOutline"></at-button>
            <at-button id="unsaved-panel-discard-confirm" label="Discard" type="destructive"></at-button>
        </div>
    </at-card>
</at-dialog>
<script>
    (() => {
        const overlay = document.getElementById('unsaved-panel');
        const confirm = document.getElementById('unsaved-panel-discard');
        const input = document.getElementById('unsaved-panel-name');
        const pristine = input.getAttribute('value');
        const setDirty = (value) => {
            overlay.has_unsaved_changes = value !== pristine;
        };
        const reset = () => {
            input.value = pristine;
            overlay.has_unsaved_changes = false;
        };
        input.addEventListener('atuiChange', (event) => setDirty(event.detail));
        overlay.addEventListener('atuiSidepanelCloseRefused', (event) => {
            if (event.detail.reason === 'esc') confirm.openDialog();
        });
        document.getElementById('unsaved-panel-keep').addEventListener('atuiClick', () => confirm.closeDialog());
        document.getElementById('unsaved-panel-discard-confirm').addEventListener('atuiClick', () => {
            confirm.closeDialog();
            reset();
            overlay.closeSidePanel();
        });
        document.getElementById('unsaved-panel-cancel').addEventListener('atuiClick', () => {
            reset();
            overlay.closeSidePanel();
        });
        document.getElementById('unsaved-panel-save').addEventListener('atuiClick', () => {
            overlay.has_unsaved_changes = false;
            overlay.closeSidePanel();
        });
    })();
</script>
`;
export const Default = Template.bind({});
Default.args = {
    panel_id: 'panel',
    panel_title: 'Panel title',
    panel_subtitle: 'Panel subtitle',
    origin: 'right',
    size: 'xs',
    hide_scrollbar: false,
    click_out_to_close: false,
    show_close_button: true,
};
export const ExternalTrigger = ExternalTriggerTemplate.bind({});
ExternalTrigger.args = {
    panel_id: 'external-panel',
    trigger_id: 'external-panel-trigger',
    trigger_label: 'Open Side Panel',
    panel_title: 'External Trigger Panel',
    panel_subtitle: 'Opened via external trigger',
    origin: 'right',
    size: 'md',
};
export const TableRowExample = TableRowExampleTemplate.bind({});
TableRowExample.storyName = 'Table Row Example';
TableRowExample.parameters = {
    docs: {
        description: {
            story: 'Example showing how to use external triggers in table rows with unique IDs to avoid collisions.',
        },
    },
};
export const FooterSlot = FooterSlotTemplate.bind({});
FooterSlot.storyName = 'Footer Slot';
FooterSlot.args = {
    panel_title: 'Edit item',
    panel_subtitle: 'Actions live in the footer slot',
    size: 'md',
};
FooterSlot.parameters = {
    docs: {
        description: {
            story: "The footer slot carries the header's surface treatment. It sits directly beneath short content and sticks to the bottom edge only once the panel scrolls.",
        },
    },
};
export const FlushContent = FlushContentTemplate.bind({});
FlushContent.storyName = 'Flush Content';
FlushContent.args = {
    panel_title: 'Site summary',
    size: 'lg',
};
FlushContent.parameters = {
    docs: {
        description: {
            story: 'The content area is padded by default. Set `padding="false"` when the slotted content pads itself -- a peek view rendering a page summary usually spaces at the page component, and would otherwise be indented twice.',
        },
    },
};
export const UnsavedChanges = UnsavedChangesTemplate.bind({});
UnsavedChanges.storyName = 'Unsaved Changes';
UnsavedChanges.parameters = {
    docs: {
        description: {
            story: 'Escape on a form with unsaved input opens the host\'s discard confirm instead of closing (docs/ux-patterns/confirmations.md § 4). The host tracks the form\'s dirty state and binds `has_unsaved_changes` to it. The component then refuses Escape and a click outside and emits `atuiSidepanelCloseRefused`. The host opens its own "Discard unsaved changes" confirm on the `esc` reason and closes the panel with `closeSidePanel()` if the user discards. Cancel and the close button close the form with no confirm, because each is a decision. Type in the field, then press Escape.',
        },
    },
};
