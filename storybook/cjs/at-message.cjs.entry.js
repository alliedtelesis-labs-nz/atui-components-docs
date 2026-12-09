'use strict';

var index = require('./index-CMPxRcYS.js');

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
        return (index.h("div", { key: '7b887d5a9b99f3f92fdbb53e8f903ae163f9f53b', class: this.hostClasses, "data-name": "message-container" }, index.h("at-icon", { key: 'd951f3b3a6c39e45490653b1ccacfda3fec6cd1d', class: `mr-8 ${messageVariants.iconFill[this.type]}`, "data-name": "message-icon", name: this.iconName }), index.h("div", { key: 'f91eb3df81c6cbe4fb04419cd71fa98478a0afcd', class: "flex w-full flex-row justify-between gap-4 text-sm" }, index.h("div", { key: 'b2ee16bf53b6d1c4f5df9080ed6a896c1fa9d945' }, this.message_title && (index.h("div", { key: 'c827f861b32a5bb56983d1c9c6d8ac8e0a5abef4', class: "text-foreground mb-4 leading-normal font-medium", "data-name": "message-title" }, this.message_title)), this.content && (index.h("div", { key: '8815c4504e9e09d14634eefec879643afddf2b5b', class: "text-foreground leading-normal", "data-name": "message-content" }, this.content)), index.h("slot", { key: 'ee9e6f31cde17942903be0208ccc47d92494c6eb' })), index.h("slot", { key: 'd680a1d433be1d93d84bad3c053a9f5cbcf9e74c', name: "actions" }))));
    }
};
AtMessage.style = atMessageCss();

exports.at_message = AtMessage;
