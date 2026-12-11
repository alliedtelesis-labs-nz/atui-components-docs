'use strict';

function describedBy(...ids) {
    const present = ids.filter((id) => !!id);
    return present.length > 0 ? present.join(' ') : undefined;
}

exports.describedBy = describedBy;
