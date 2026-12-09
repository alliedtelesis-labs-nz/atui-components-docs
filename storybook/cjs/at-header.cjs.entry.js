'use strict';

var index = require('./index-BJPn9LbC.js');

const AtHeader = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    /**
     * Size of the header.
     */
    size = 'h1';
    /**
     * Title of the header.
     */
    header_title;
    /**
     * Subtitle of the header.
     */
    subtitle;
    /**
     * Adds a border to the bottom of the header.
     */
    border;
    /**
     * Adds 16 pixels of padding to the header element
     */
    padding = true;
    render() {
        const validHeadings = [
            'h1',
            'h2',
            'h3',
            'h4',
            'h5',
            'h6',
        ];
        const HeadingTag = validHeadings.includes(this.size)
            ? this.size
            : 'div';
        return (index.h(index.Host, { key: '76e7dfe577fb2e1050bc6cace66d0d9251389517', class: `flex flex-row flex-wrap items-center justify-between gap-8 overflow-hidden ${this.padding ? 'p-16' : ''} ${this.border ? 'border-muted border-b' : ''}` }, index.h("div", { key: '7838d3c7b43c062c25eb30d0d7a5c2c78278f2b3', class: "flex items-center gap-8 overflow-hidden" }, index.h("slot", { key: 'de8e750f813b473bf67a26b20fdf80883f999589', name: "title-prefix" }), index.h("div", { key: 'c3736f105e52f87ad129e91bbbe2d823e283a754', class: "flex flex-grow flex-col overflow-hidden" }, index.h("div", { key: 'f76e73dd96d7656b3046492f8ed81bd22ae190c2', class: `${this.size} flex items-center`, "data-name": "header-title-wrapper" }, this.header_title && (index.h(HeadingTag, { key: '18a265f45f710c534a49ada23ebf1d8a433ec38b', class: "flex items-center gap-8 truncate", "data-name": "header-title" }, index.h("slot", { key: '5cfe1cc4eee6fc24f8771e88a794f70f180f4a76', name: "icon" }), this.header_title)), index.h("slot", { key: 'c4e834e4cdfd6ff1739d326c399543fff6fcaf49', name: "title-suffix" })), index.h("slot", { key: '04792162ce08edf06bb6ebcaec11983cf84c7e7b', name: "custom-title" }), this.subtitle && (index.h("span", { key: 'c7703be82d9d578f9a7f0538b1c4b5ced49680c0', class: "text-secondary truncate text-sm font-normal", "data-name": "header-subtitle" }, this.subtitle)), index.h("slot", { key: '26612e13e6ba783d76dcce58d0b1a9517a9799e6', name: "subtitle-content" }))), index.h("div", { key: '10f2304ff925e01f68798178135747682582d78f', class: 'flex items-center gap-8' }, index.h("slot", { key: '502a88afa2dc0cbcdcf6f815336f77c07e07f19d', name: 'actions' }))));
    }
};

exports.at_header = AtHeader;
