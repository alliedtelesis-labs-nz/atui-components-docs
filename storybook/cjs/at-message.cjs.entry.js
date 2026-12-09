'use strict';

var index = require('./index-a_eNcEa8.js');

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
        return (index.h("div", { key: '92601873ee61dd53f9665a2d6eb6ffecc948fb5e', class: this.hostClasses, "data-name": "message-container" }, index.h("at-icon", { key: 'bbf8514c2ef8499da431cdb763fc76d09799b3e3', class: `mr-8 ${messageVariants.iconFill[this.type]}`, "data-name": "message-icon", name: this.iconName }), index.h("div", { key: 'c1d3ab772f48e3177a9006a49101c5e46b865cc2', class: "flex w-full flex-row justify-between gap-4 text-sm" }, index.h("div", { key: 'c3424921eba3e98c43e21747b2c6ed6d2be76e25' }, this.message_title && (index.h("div", { key: '9666f99c353ea20da80e3f4ba046dba931c71ee6', class: "text-foreground mb-4 leading-normal font-medium", "data-name": "message-title" }, this.message_title)), this.content && (index.h("div", { key: '5c15798863bbd83ebbcf438a47b34c5904139f48', class: "text-foreground leading-normal", "data-name": "message-content" }, this.content)), index.h("slot", { key: 'ec9e48fda48330afb26529752d1d9fab8711229a' })), index.h("slot", { key: '8cf8dd7dee0ffede6f59c14cfa06c1a0b01b0e85', name: "actions" }))));
    }
};
AtMessage.style = atMessageCss();

exports.at_message = AtMessage;
