import { h, Host } from "@stencil/core";
import { atParseRssi } from "../../../../utils/signal-strength";
/**
 * @category Data Tables
 * @description A cell component that renders an RSSI value in dBm as signal-strength bars, followed by the dBm value by default.
 */
export class AtSignalStrengthCell {
    el;
    rssi;
    params;
    init(params) {
        this.params = params;
        const value = params.mapValueToRssi
            ? params.mapValueToRssi(params.data)
            : params.value;
        this.rssi = atParseRssi(value);
    }
    getGui() {
        return this.el;
    }
    refresh(params) {
        this.init(params);
        return true;
    }
    render() {
        return (h(Host, { key: 'a466e04cb9002b0df3dbc1e74fa3c19b3965c949', class: "flex h-full items-center" }, h("at-signal-strength", { key: '5f4d754c1493c31ab639124537ea3661475467c1', rssi: this.rssi, thresholds: this.params?.thresholds, variant: this.params?.variant ?? 'status', size: this.params?.size ?? 'md', show_value: this.params?.show_value ?? true })));
    }
    static get is() { return "at-signal-strength-cell"; }
    static get states() {
        return {
            "rssi": {},
            "params": {}
        };
    }
    static get elementRef() { return "el"; }
}
