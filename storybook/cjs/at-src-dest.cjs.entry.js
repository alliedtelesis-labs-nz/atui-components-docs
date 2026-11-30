'use strict';

var index = require('./index-nAdgHa5m.js');

const AtSrcDestComponent = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    /**
     * Title displayed on the left
     */
    src_title;
    /**
     * Text displayed on the left
     */
    src_text;
    /**
     * Subtitle displayed on the left
     */
    src_subtitle;
    /**
     * Title displayed on the right
     */
    dest_title;
    /**
     * Text displayed on the right
     */
    dest_text;
    /**
     * Subtitle displayed on the right
     */
    dest_subtitle;
    /**
     * Aligns the content to the left or center of the container
     */
    align = 'left';
    render() {
        return (index.h(index.Host, { key: '4f8b476e2067ce207497ac9335279209fd420dd2', class: `flex flex-wrap items-center gap-16 ${this.align === 'center' ? 'justify-center' : 'justify-start'}` }, this.src_title && (index.h("h4", { key: '60e57ee18e4b178e215688c60a55b5b2173f6d23', class: "h4", "data-name": "src-title" }, this.src_title)), (this.src_text || this.src_subtitle) && (index.h("div", { key: 'bae55eb3a85d3e8aa00d3f015f9df10caf4ef421' }, this.src_text && (index.h("p", { key: 'c1bb2c319547c851b7d72a5c7a2b7f1eea4658ad', class: "text-foreground font-medium", "data-name": "src-text" }, this.src_text)), this.src_subtitle && (index.h("p", { key: 'ea17f598216d6044966dee3b1e8417243b56dd8b', class: "text-secondary", "data-name": "src-subtitle" }, this.src_subtitle)))), index.h("div", { key: 'b3f2db631c3c4bf864d8ca204a0cff35cbe2a4a8', class: "text-muted flex flex-row items-center gap-4" }, index.h("at-icon", { key: '9c500692df6a05fb6eb1d593e98173173994c925', name: "arrow_left", size: "1.2857rem" }), index.h("at-icon", { key: 'cb888c171385b1532ed118c4a86c416cf0b73c32', name: "arrow_right", size: "1.2857rem" })), (this.dest_text || this.dest_subtitle) && (index.h("div", { key: 'cc3249484fa784c391e6815fa77a48e755fa58c4', class: "text-right" }, this.dest_text && (index.h("p", { key: 'a3457a739cc16b06c530dde80e429f333a8c8da2', class: "text-foreground font-medium", "data-name": "dest-text" }, this.dest_text)), this.dest_subtitle && (index.h("p", { key: '010770b0951c23cf1ccf077fe0706d266df08624', class: "text-secondary", "data-name": "dest-subtitle" }, this.dest_subtitle)))), this.dest_title && (index.h("h4", { key: 'b01c946c8c7fef5f752c9efcec6c2e89a1c81793', class: "h4", "data-name": "dest-title" }, this.dest_title))));
    }
};

exports.at_src_dest = AtSrcDestComponent;
