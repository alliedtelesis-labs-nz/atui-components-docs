'use strict';

const TABSET_ID = Symbol.for('atuiTabsetId');
function tabsetPrefix(tabset) {
    if (!tabset)
        return '';
    tabset[TABSET_ID] ??=
        `tabs-${Math.random().toString(36).substring(2, 11)}-`;
    return tabset[TABSET_ID];
}
function tabTriggerId(tabset, tabId) {
    return `${tabsetPrefix(tabset)}tab-${tabId}`;
}
function tabPanelId(tabset, tabId) {
    return `${tabsetPrefix(tabset)}panel-${tabId}`;
}

exports.tabPanelId = tabPanelId;
exports.tabTriggerId = tabTriggerId;
