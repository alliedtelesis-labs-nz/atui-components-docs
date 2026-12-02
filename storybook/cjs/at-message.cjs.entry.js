'use strict';

var index = require('./index-nAdgHa5m.js');

const atMessageCss = () => `at-message [slot=actions]{align-self:start}`;

const messageVariants = {
    base: 'flex p-[14px] text-foreground text-left rounded-[0.3rem]',
    icon: {
        error: 'error',
        warning: 'warning',
        success: 'success',
        info: 'info_filled',
        default: '',
    },
    iconFill: {
        error: 'fill-feedback-error-accent',
        warning: 'fill-feedback-warning-accent',
        success: 'fill-feedback-success-accent',
        info: 'fill-feedback-info-accent',
        default: 'text-feedback-foreground',
    },
    background: {
        high: {
            error: 'bg-feedback-error-background',
            warning: 'bg-feedback-warning-background',
            success: 'bg-feedback-success-background',
            info: 'bg-feedback-info-background',
            default: 'bg-feedback-background',
        },
        low: '',
    },
};
const AtMessage = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    /**
     * Type of the message.
     */
    type = 'default';
    /**
     * Theme of the message, either "light" or "default".
     */
    impact = 'high';
    /**
     * Title of the app message.
     */
    message_title;
    /**
     * An icon is provided for success, warning, error, or info types.
     * Custom icon can be used by providing the carbon icon name.
     */
    icon;
    /**
     * Content of the message.
     */
    content;
    get iconName() {
        if (this.icon) {
            return this.icon;
        }
        else {
            return messageVariants.icon[this.type];
        }
    }
    get hostClasses() {
        return `${messageVariants.base} ${messageVariants.background[this.impact][this.type]}`;
    }
    render() {
        return (index.h("div", { key: 'ce409bfcf4400b8dfb515f7ff87a74996183e858', class: this.hostClasses, "data-name": "message-container" }, index.h("at-icon", { key: 'cdae2d5ae73c594448a04368f19664de84f6b683', class: `mr-8 ${messageVariants.iconFill[this.type]}`, "data-name": "message-icon", name: this.iconName }), index.h("div", { key: '08ae9f55d5de65da6344435b8fe5abbc1a3f85b2', class: "flex w-full flex-row justify-between gap-4 text-sm" }, index.h("div", { key: 'ae98139e5fc851a446e6bc626e6d3347e13e0e8d' }, this.message_title && (index.h("div", { key: 'e7ca55691c0ebd97080f00de4c1262cc2e898d76', class: "text-foreground mb-4 leading-normal font-medium", "data-name": "message-title" }, this.message_title)), this.content && (index.h("div", { key: 'f0f9678e5296b54088255d14f280bd5a89e5d89c', class: "text-foreground leading-normal", "data-name": "message-content" }, this.content)), index.h("slot", { key: '4b20672e9fad7ab3a58ed8a4830c33fde31a05ef' })), index.h("slot", { key: '39f1a537aa7edbdb78e0db83a7fce4c3d6aa1a70', name: "actions" }))));
    }
};
AtMessage.style = atMessageCss();

exports.at_message = AtMessage;
