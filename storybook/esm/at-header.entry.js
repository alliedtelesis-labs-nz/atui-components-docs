import { r as registerInstance, h, H as Host } from './index-Clw7CED6.js';

const AtHeader = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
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
        return (h(Host, { key: '09676cf18a0493cdf388ff1b3705d4e193939dec', class: `flex flex-row flex-wrap items-center justify-between gap-8 overflow-hidden ${this.padding ? 'p-16' : ''} ${this.border ? 'border-muted border-b' : ''}` }, h("div", { key: '128d2558460f0a0eecce42f0d384aec1551d0e97', class: "flex items-center gap-8 overflow-hidden" }, h("slot", { key: '01a1ea0d4f7cf6d15d8551b20b3d68ed162652fb', name: "title-prefix" }), h("div", { key: 'a7e31bb82ffa7f177b815f9b8f9002dce0d829ea', class: "flex flex-grow flex-col overflow-hidden" }, h("div", { key: '5598647706d0eaa0b49c83c7600b888ef3fe2727', class: `${this.size} flex items-center`, "data-name": "header-title-wrapper" }, this.header_title && (h(HeadingTag, { key: '572ac781d72bb10c0a524fce4fad590de18d4ee6', class: "flex items-center gap-8 truncate", "data-name": "header-title" }, h("slot", { key: '428ab2ad6d28150e5969d0a6d7afd253c520ab65', name: "icon" }), this.header_title)), h("slot", { key: '557f2e31ad3c63adfeaf6e0ed15802487ec778e4', name: "title-suffix" })), h("slot", { key: '1bfd9bec75d9747110bb3a9d94cfa1aa3ebb0451', name: "custom-title" }), this.subtitle && (h("span", { key: '0ecd8c14475664e51d6cdd9f76340401a183758d', class: "text-secondary truncate text-sm font-normal", "data-name": "header-subtitle" }, this.subtitle)), h("slot", { key: '366e0bcb30eea0421dc4704a31ed59e103db0c62', name: "subtitle-content" }))), h("div", { key: '4aad598de3c97e41d620486dc2bf810d8c1767f5', class: 'flex items-center gap-8' }, h("slot", { key: 'fb17a0287fe393ca68eb0ba48e8a63927cc0cd05', name: 'actions' }))));
    }
};

export { AtHeader as at_header };
