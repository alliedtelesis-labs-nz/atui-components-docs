'use strict';

var index = require('./index-Caiyyh-e.js');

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
        return (index.h(index.Host, { key: 'eab5358f942e8da2bcb83295d6c897f0babe0847', class: `flex flex-wrap items-center gap-16 ${this.align === 'center' ? 'justify-center' : 'justify-start'}` }, this.src_title && (index.h("h4", { key: '45af73e1796d0b7b640c8358cbe0a5b5c8205f54', class: "h4", "data-name": "src-title" }, this.src_title)), (this.src_text || this.src_subtitle) && (index.h("div", { key: '5aa5f4f2b5476ae161e209574bd1180cb43c8eff' }, this.src_text && (index.h("p", { key: '701a58bd7ffa186df6f35b52004589eeb161ad38', class: "text-foreground font-medium", "data-name": "src-text" }, this.src_text)), this.src_subtitle && (index.h("p", { key: '660b89209dfeca15e89a2eefb863428ac07e5667', class: "text-secondary", "data-name": "src-subtitle" }, this.src_subtitle)))), index.h("div", { key: '288cbee94dabb04f5cf9a405e51ce3c0d451dc71', class: "text-muted flex flex-row items-center gap-4" }, index.h("at-icon", { key: '390ca124e096d1c38ec6ab7f6e4c2376af303a2b', name: "arrow_left", size: "1.2857rem" }), index.h("at-icon", { key: '07e8a3aa88a86ff5cd34f70b33512da2b10bb157', name: "arrow_right", size: "1.2857rem" })), (this.dest_text || this.dest_subtitle) && (index.h("div", { key: '3a8ae8def4b5d0a2a61c4a7a02fabbf91adbcc07', class: "text-right" }, this.dest_text && (index.h("p", { key: '8ffcf1d305098277fe29f08f0a1f94cad3ed839f', class: "text-foreground font-medium", "data-name": "dest-text" }, this.dest_text)), this.dest_subtitle && (index.h("p", { key: 'c17a8b0f56d6a5a56df34a7476290b0f3f11ff5d', class: "text-secondary", "data-name": "dest-subtitle" }, this.dest_subtitle)))), this.dest_title && (index.h("h4", { key: '0ecf6e950ad0c0c1a5cd3a49002b29d92315bb46', class: "h4", "data-name": "dest-title" }, this.dest_title))));
    }
};

exports.at_src_dest = AtSrcDestComponent;
