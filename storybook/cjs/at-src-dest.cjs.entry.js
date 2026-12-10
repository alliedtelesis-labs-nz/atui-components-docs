'use strict';

var index = require('./index-CiVhNF3R.js');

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
        return (index.h(index.Host, { key: 'd37dd79672cbe7b8ed36100d5e101a67e25e55a4', class: `flex flex-wrap items-center gap-16 ${this.align === 'center' ? 'justify-center' : 'justify-start'}` }, this.src_title && (index.h("h4", { key: 'bb56f36b1c5beac84f5b4c4901c7697851999736', class: "h4", "data-name": "src-title" }, this.src_title)), (this.src_text || this.src_subtitle) && (index.h("div", { key: 'c5f8cc7428c53d51aa1d4f844da5831324765e76' }, this.src_text && (index.h("p", { key: '997d000c251c8bcbfb4402b3148e7a09a361d4da', class: "text-foreground font-medium", "data-name": "src-text" }, this.src_text)), this.src_subtitle && (index.h("p", { key: '8136852604ffb915276d4ed55499aa0580453aae', class: "text-secondary", "data-name": "src-subtitle" }, this.src_subtitle)))), index.h("div", { key: '8b3968c6d1879a36d4a22ec98e84f54f7f32d4da', class: "text-muted flex flex-row items-center gap-4" }, index.h("at-icon", { key: 'ae50394c6f5487db21fe5d23b8a045e6eec721f6', name: "arrow_left", size: "1.2857rem" }), index.h("at-icon", { key: '205e67c9caeaa54098a37c69debbe16e65a5ae6a', name: "arrow_right", size: "1.2857rem" })), (this.dest_text || this.dest_subtitle) && (index.h("div", { key: '70b9d3ef8ad67467e9de4028f99c13c4652aaae4', class: "text-right" }, this.dest_text && (index.h("p", { key: '4661b40662ab5f0b1767e60e500c1fb12cbd5998', class: "text-foreground font-medium", "data-name": "dest-text" }, this.dest_text)), this.dest_subtitle && (index.h("p", { key: 'fa6f6bcbf8fc6d088453c67e36b4642dbd91a061', class: "text-secondary", "data-name": "dest-subtitle" }, this.dest_subtitle)))), this.dest_title && (index.h("h4", { key: 'c55782e5378bd42e0315057f5695563e3200f7bf', class: "h4", "data-name": "dest-title" }, this.dest_title))));
    }
};

exports.at_src_dest = AtSrcDestComponent;
