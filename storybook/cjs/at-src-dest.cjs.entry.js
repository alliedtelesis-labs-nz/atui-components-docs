'use strict';

var index = require('./index-BJPn9LbC.js');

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
        return (index.h(index.Host, { key: '5a1a6a2c2d96ed8843fe05e024bbcf64680b5bbc', class: `flex flex-wrap items-center gap-16 ${this.align === 'center' ? 'justify-center' : 'justify-start'}` }, this.src_title && (index.h("h4", { key: 'c0196bc50fd669cee9819e12ad589005f66c0a20', class: "h4", "data-name": "src-title" }, this.src_title)), (this.src_text || this.src_subtitle) && (index.h("div", { key: 'b34148227813c7fc97a8f83af66ae8141fb8a311' }, this.src_text && (index.h("p", { key: 'd1e480e8cc1afee7c85e4314096911c244d226d0', class: "text-foreground font-medium", "data-name": "src-text" }, this.src_text)), this.src_subtitle && (index.h("p", { key: '57d6d9cf5ca752e238a63b1561d5932bd58cd877', class: "text-secondary", "data-name": "src-subtitle" }, this.src_subtitle)))), index.h("div", { key: '5a06659419ec4b0f6297a33479111547b504f97c', class: "text-muted flex flex-row items-center gap-4" }, index.h("at-icon", { key: 'dddb3238e456c3c5d7c4c0126035f735915614fb', name: "arrow_left", size: "1.2857rem" }), index.h("at-icon", { key: 'b6d3b29726ade126902cd275afc1799fbc257e2b', name: "arrow_right", size: "1.2857rem" })), (this.dest_text || this.dest_subtitle) && (index.h("div", { key: '7db379d5bf7955b42545af1bf7c9723b7b5297ce', class: "text-right" }, this.dest_text && (index.h("p", { key: 'bbe4677a5da97dc2fec744bc8f3d9640af8d24e3', class: "text-foreground font-medium", "data-name": "dest-text" }, this.dest_text)), this.dest_subtitle && (index.h("p", { key: 'fdf1b97adb2e441dfa73e1e03ae4649a5c855d1a', class: "text-secondary", "data-name": "dest-subtitle" }, this.dest_subtitle)))), this.dest_title && (index.h("h4", { key: 'ff9b4f19ecca04e86321d449f6cf0a847a76f363', class: "h4", "data-name": "dest-title" }, this.dest_title))));
    }
};

exports.at_src_dest = AtSrcDestComponent;
