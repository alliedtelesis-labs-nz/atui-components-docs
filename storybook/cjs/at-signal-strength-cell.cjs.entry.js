'use strict';

var index = require('./index-nAdgHa5m.js');
var signalStrength = require('./signal-strength-CunZSyq8.js');

const AtSignalStrengthCell = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    get el() { return index.getElement(this); }
    rssi;
    params;
    init(params) {
        this.params = params;
        const value = params.mapValueToRssi
            ? params.mapValueToRssi(params.data)
            : params.value;
        this.rssi = signalStrength.atParseRssi(value);
    }
    getGui() {
        return this.el;
    }
    refresh(params) {
        this.init(params);
        return true;
    }
    render() {
        return (index.h(index.Host, { key: 'a466e04cb9002b0df3dbc1e74fa3c19b3965c949', class: "flex h-full items-center" }, index.h("at-signal-strength", { key: '5f4d754c1493c31ab639124537ea3661475467c1', rssi: this.rssi, thresholds: this.params?.thresholds, variant: this.params?.variant ?? 'status', size: this.params?.size ?? 'md', show_value: this.params?.show_value ?? true })));
    }
};

exports.at_signal_strength_cell = AtSignalStrengthCell;
