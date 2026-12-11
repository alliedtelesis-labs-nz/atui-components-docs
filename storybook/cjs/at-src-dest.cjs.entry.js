'use strict';

var index = require('./index-BKYJP74Y.js');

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
        return (index.h(index.Host, { key: 'd37dd79672cbe7b8ed36100d5e101a67e25e55a4', class: `flex flex-wrap items-center gap-16 ${this.align === 'center' ? 'justify-center' : 'justify-start'}` }, this.src_title && (index.h("h4", { key: 'bb56f36b1c5beac84f5b4c4901c7697851999736', class: "h4", "data-name": "src-title" }, this.src_title)), (this.src_text || this.src_subtitle) && (index.h("div", { key: 'c5f8cc7428c53d51aa1d4f844da5831324765e76' }, this.src_text && (index.h("p", { key: '997d000c251c8bcbfb4402b3148e7a09a361d4da', class: "text-foreground font-medium", "data-name": "src-text" }, this.src_text)), this.src_subtitle && (index.h("p", { key: '8136852604ffb915276d4ed55499aa0580453aae', class: "text-secondary", "data-name": "src-subtitle" }, this.src_subtitle)))), index.h("div", { key: 'b104929e44d97d2422469a88b47301b0edbd0837', class: "text-muted flex flex-row items-center gap-4", "aria-hidden": "true" }, index.h("at-icon", { key: 'c2c84b286d883723cc5c2ef4eae5e0a5d9a399e7', name: "arrow_left", size: "1.2857rem" }), index.h("at-icon", { key: 'b7c70eac2f48eb9685d0968c9aa8539f3db912f3', name: "arrow_right", size: "1.2857rem" })), (this.dest_text || this.dest_subtitle) && (index.h("div", { key: 'fd5d8408eecda2f4fdd989af7b1ddd104863e77f', class: "text-right" }, this.dest_text && (index.h("p", { key: 'f4e46a873036efb5de9563e37d16196a7b4a58ca', class: "text-foreground font-medium", "data-name": "dest-text" }, this.dest_text)), this.dest_subtitle && (index.h("p", { key: '0fc97050787a14b94a147529016e4671ce4173bc', class: "text-secondary", "data-name": "dest-subtitle" }, this.dest_subtitle)))), this.dest_title && (index.h("h4", { key: '0f9406ae882d84ee8ea538faef7df3997c9355f1', class: "h4", "data-name": "dest-title" }, this.dest_title))));
    }
};

exports.at_src_dest = AtSrcDestComponent;
