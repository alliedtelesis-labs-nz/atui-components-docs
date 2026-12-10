'use strict';

var index = require('./index-CiVhNF3R.js');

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
        return (index.h("div", { key: 'e60a6c2f0c8d9bb3b6bd544e61d1bf5d3f3e0b21', class: this.hostClasses, "data-name": "message-container" }, index.h("at-icon", { key: '77119a5a803227a98bfeafc3b9831bb29cca378d', class: `mr-8 ${messageVariants.iconFill[this.type]}`, "data-name": "message-icon", name: this.iconName }), index.h("div", { key: '761414df5355c2bcfea070a03ec060eb6a7473a4', class: "flex w-full flex-row justify-between gap-4 text-sm" }, index.h("div", { key: '3f0042d5d6d836aacb18fac1c819587e01164cc8' }, this.message_title && (index.h("div", { key: '966b07765e833e51223668e055f72f32819b7301', class: "text-foreground mb-4 leading-normal font-medium", "data-name": "message-title" }, this.message_title)), this.content && (index.h("div", { key: 'a51d37d144fd7df30bb7de44d71ff087ba775de3', class: "text-foreground leading-normal", "data-name": "message-content" }, this.content)), index.h("slot", { key: 'e3c52b2844fe97dd07104a6b51e959534cdd36a6' })), index.h("slot", { key: '9b24a7851cbbf9b4365a94b8f7ebed99bf1551b1', name: "actions" }))));
    }
};
AtMessage.style = atMessageCss();

exports.at_message = AtMessage;
