const Template = (args) => `
<at-dialog dialog_id="${args.dialog_id ?? ''}">
    <div style="display: flex; flex-direction: column; justify-content: center; padding: 3rem;">
        <at-header header_title="Dialog Title">
            <at-icon slot="icon" name="home" />
        </at-header>
        <at-button label="Close dialog" onclick={document.querySelector("#${args.dialog_id ?? ''}").close()} />
    </div>
</at-dialog>
<at-button label="Open Dialog" onclick={document.querySelector("#${args.dialog_id ?? ''}").showModal()} />
`;
const ExternalTriggerTemplate = (args) => `
<at-button data-dialog="${args.trigger_id}" label="${args.trigger_label || 'Open Dialog'}" type="primary"></at-button>
<at-dialog dialog_id="${args.dialog_id}" trigger_id="${args.trigger_id}">
    <div style="display: flex; flex-direction: column; justify-content: center; padding: 3rem;">
        <at-header header_title="External Trigger Dialog">
            <at-icon slot="icon" name="home" />
        </at-header>
        <p>This dialog was opened using an external trigger element!</p>
    </div>
</at-dialog>
`;
const TableRowExampleTemplate = () => `
<table style="width: 100%; border-collapse: collapse;">
    <thead>
        <tr>
            <th style="border: 1px solid #ddd; padding: 8px;">User</th>
            <th style="border: 1px solid #ddd; padding: 8px;">Action</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td style="border: 1px solid #ddd; padding: 8px;">John Doe</td>
            <td style="border: 1px solid #ddd; padding: 8px;">
                <at-button data-dialog="user-action-1" label="View details" type="primary" size="sm"></at-button>
            </td>
        </tr>
        <tr>
            <td style="border: 1px solid #ddd; padding: 8px;">Jane Smith</td>
            <td style="border: 1px solid #ddd; padding: 8px;">
                <at-button data-dialog="user-action-2" label="View details" type="primary" size="sm"></at-button>
            </td>
        </tr>
    </tbody>
</table>

<at-dialog dialog_id="dialog-1" trigger_id="user-action-1">
    <div style="padding: 2rem;">
        <h3>John Doe Details</h3>
        <p>User ID: user-1</p>
        <p>Email: john.doe@example.com</p>
    </div>
</at-dialog>

<at-dialog dialog_id="dialog-2" trigger_id="user-action-2">
    <div style="padding: 2rem;">
        <h3>Jane Smith Details</h3>
        <p>User ID: user-2</p>
        <p>Email: jane.smith@example.com</p>
    </div>
</at-dialog>
`;
const LongContentTemplate = (args) => `
<at-button label="Open Dialog" type="primary" onclick="document.querySelector('at-dialog[dialog_id=&quot;${args.dialog_id}&quot;]').openDialog()"></at-button>
<at-dialog dialog_id="${args.dialog_id}">
    <at-card card_title="Edit network profile" subtitle="The card is capped to the dialog, and its content scrolls" class="w-[480px]">
        <div class="flex flex-col gap-16">
            ${Array.from({ length: args.field_count }, (_, i) => `<at-input label="Field ${i + 1}" placeholder="Value ${i + 1}"></at-input>`).join('')}
        </div>
        <div slot="card-footer" class="flex justify-end gap-8">
            <at-button label="Cancel" type="secondary" onclick="document.querySelector('at-dialog[dialog_id=&quot;${args.dialog_id}&quot;]').closeDialog()"></at-button>
            <at-button label="Save" type="primary" onclick="document.querySelector('at-dialog[dialog_id=&quot;${args.dialog_id}&quot;]').closeDialog()"></at-button>
        </div>
    </at-card>
</at-dialog>
`;
const UnsavedChangesTemplate = () => `
<at-button label="Edit site" type="primary" onclick="document.getElementById('unsaved-dialog').openDialog()"></at-button>
<at-dialog id="unsaved-dialog" close_backdrop="false">
    <at-card card_title="Edit site" class="w-panel-md">
        <at-input id="unsaved-dialog-name" label="Name" value="Harbour Road"></at-input>
        <div slot="card-footer" class="flex justify-end gap-8">
            <at-button id="unsaved-dialog-cancel" label="Cancel" type="secondaryOutline"></at-button>
            <at-button id="unsaved-dialog-save" label="Save" type="primary"></at-button>
        </div>
    </at-card>
</at-dialog>
<at-dialog id="unsaved-dialog-discard" role="alertdialog" close_backdrop="false">
    <at-card card_title="Discard unsaved changes" class="w-panel-md">
        <p class="text-sm">Your changes to the site are not saved. Discarding them cannot be undone.</p>
        <div slot="card-footer" class="flex justify-end gap-8">
            <at-button id="unsaved-dialog-keep" label="Keep editing" type="secondaryOutline"></at-button>
            <at-button id="unsaved-dialog-discard-confirm" label="Discard" type="destructive"></at-button>
        </div>
    </at-card>
</at-dialog>
<script>
    (() => {
        const overlay = document.getElementById('unsaved-dialog');
        const confirm = document.getElementById('unsaved-dialog-discard');
        const input = document.getElementById('unsaved-dialog-name');
        const pristine = input.getAttribute('value');
        const setDirty = (value) => {
            overlay.has_unsaved_changes = value !== pristine;
        };
        const reset = () => {
            input.value = pristine;
            overlay.has_unsaved_changes = false;
        };
        input.addEventListener('atuiChange', (event) => setDirty(event.detail));
        overlay.addEventListener('atuiDialogCloseRefused', (event) => {
            if (event.detail.reason === 'esc') confirm.openDialog();
        });
        document.getElementById('unsaved-dialog-keep').addEventListener('atuiClick', () => confirm.closeDialog());
        document.getElementById('unsaved-dialog-discard-confirm').addEventListener('atuiClick', () => {
            confirm.closeDialog();
            reset();
            overlay.closeDialog();
        });
        document.getElementById('unsaved-dialog-cancel').addEventListener('atuiClick', () => {
            reset();
            overlay.closeDialog();
        });
        document.getElementById('unsaved-dialog-save').addEventListener('atuiClick', () => {
            overlay.has_unsaved_changes = false;
            overlay.closeDialog();
        });
    })();
</script>
`;
export default {
    title: 'Components/Dialog',
};
export const Default = Template.bind({});
Default.args = {
    dialog_id: 'dialog',
};
export const ExternalTrigger = ExternalTriggerTemplate.bind({});
ExternalTrigger.args = {
    dialog_id: 'external-dialog',
    trigger_id: 'external-trigger',
    trigger_label: 'Open Dialog',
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
export const LongContent = LongContentTemplate.bind({});
LongContent.storyName = 'Dialog with long content';
LongContent.args = {
    dialog_id: 'long-content-dialog',
    field_count: 20,
};
LongContent.parameters = {
    docs: {
        description: {
            story: 'A slotted at-card is capped to the dialog less a 16px gutter on each side. Its content area scrolls while the header and footer stay in view. The card needs no max-h-* or overflow-y-auto classes.',
        },
    },
};
export const UnsavedChanges = UnsavedChangesTemplate.bind({});
UnsavedChanges.storyName = 'Unsaved Changes';
UnsavedChanges.parameters = {
    docs: {
        description: {
            story: 'Escape on a form with unsaved input opens the host\'s discard confirm instead of closing (docs/ux-patterns/confirmations.md § 4). The host tracks the form\'s dirty state and binds `has_unsaved_changes` to it. The component then refuses Escape and a click outside and emits `atuiDialogCloseRefused`. The host opens its own "Discard unsaved changes" confirm on the `esc` reason and closes the dialog with `closeDialog()` if the user discards. Cancel closes the form with no confirm, because it is a decision. Type in the field, then press Escape.',
        },
    },
};
