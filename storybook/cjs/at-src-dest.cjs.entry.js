'use strict';

var index = require('./index-CMPxRcYS.js');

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
        return (index.h(index.Host, { key: '32c79e7d3c7394432c7210917cee6e2ce5db46f9', class: `flex flex-wrap items-center gap-16 ${this.align === 'center' ? 'justify-center' : 'justify-start'}` }, this.src_title && (index.h("h4", { key: '00b29f5f0a27b03ec582e11c19ea97d0298890b8', class: "h4", "data-name": "src-title" }, this.src_title)), (this.src_text || this.src_subtitle) && (index.h("div", { key: 'd2c923da24c0490d4e44508b90f8751157ef43fd' }, this.src_text && (index.h("p", { key: 'a49012d7e3472194f3ddb54e74a107af12e8051e', class: "text-foreground font-medium", "data-name": "src-text" }, this.src_text)), this.src_subtitle && (index.h("p", { key: 'bd47e9ec516b3c0094e313905c6711e7284a78fe', class: "text-secondary", "data-name": "src-subtitle" }, this.src_subtitle)))), index.h("div", { key: '38b674147660fb31699c6ce71c89fcb6eb4b876a', class: "text-muted flex flex-row items-center gap-4" }, index.h("at-icon", { key: '0bf134b5aea00f04f8bc3305debd7505b5d755af', name: "arrow_left", size: "1.2857rem" }), index.h("at-icon", { key: '80beaf646791c1388e609354bc261c5cd1fafbf7', name: "arrow_right", size: "1.2857rem" })), (this.dest_text || this.dest_subtitle) && (index.h("div", { key: 'a512a0d2fe45f9adc9757d1fadf9a4103d39ce3f', class: "text-right" }, this.dest_text && (index.h("p", { key: '6fd34da31227227d35a42508702aaca4f6413a8d', class: "text-foreground font-medium", "data-name": "dest-text" }, this.dest_text)), this.dest_subtitle && (index.h("p", { key: '0f403831758582959be7e654fbfa618fc9e9256e', class: "text-secondary", "data-name": "dest-subtitle" }, this.dest_subtitle)))), this.dest_title && (index.h("h4", { key: 'ec45f3782fd16f33f34203f97bee120cd498db30', class: "h4", "data-name": "dest-title" }, this.dest_title))));
    }
};

exports.at_src_dest = AtSrcDestComponent;
