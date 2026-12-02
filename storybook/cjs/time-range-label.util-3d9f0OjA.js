'use strict';

var atTimeDate_util = require('./at-time-date.util-6Fmc04Ie.js');
var atTimeRange_models = require('./at-time-range.models-BPZ2R6EI.js');

/**
 * Name a relative range the way its language does: English drops the numeral in
 * the singular ("Last hour"), Japanese keeps it ("直近1時間"), so each locale
 * supplies whole phrases rather than parts this could concatenate.
 */
function atGetRelativeRangeLabel(time, translations) {
    if (!time?.unit || !time?.value) {
        return '';
    }
    const suffix = time.value === 1 ? 'ONE' : 'OTHER';
    const template = translations?.ATUI?.TIME?.RANGE_LABEL?.[`${time.unit}_${suffix}`];
    if (!template) {
        return `Last ${time.value} ${atTimeRange_models.AbreviatedTimeUnits[time.unit]}`;
    }
    return template.replace('{value}', String(time.value));
}
/** A whole number of seconds as its two largest units, e.g. "1hr 30min". */
function atFormatDuration(seconds) {
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    if (days > 0)
        return hours > 0 ? `${days}d ${hours}hr` : `${days}d`;
    if (hours > 0)
        return mins > 0 ? `${hours}hr ${mins}min` : `${hours}hr`;
    return `${mins}min`;
}
const MONTH_DAY = 'MMM D';
const MONTH_DAY_YEAR = 'MMM D YYYY';
const TIME_OF_DAY = 'h:mm A';
/**
 * Endpoints for an absolute range, shortened by how far apart they are: the
 * year is dropped inside the current year, and a range that starts and ends on
 * one day states that day once.
 */
function atGetAbsoluteRangeParts(from, to) {
    const start = atTimeDate_util.dayjs(from);
    const end = atTimeDate_util.dayjs(to);
    const thisYear = atTimeDate_util.dayjs().year();
    const datePart = start.year() === thisYear && end.year() === thisYear
        ? MONTH_DAY
        : MONTH_DAY_YEAR;
    if (start.isSame(end, 'day')) {
        return {
            start: start.format(`${datePart}, ${TIME_OF_DAY}`),
            end: end.format(TIME_OF_DAY),
        };
    }
    return {
        start: start.format(`${datePart}, ${TIME_OF_DAY}`),
        end: end.format(`${datePart}, ${TIME_OF_DAY}`),
    };
}
/** A single timestamp, shortened by the same year rule as a range endpoint. */
function atGetTimestampLabel(date) {
    const value = atTimeDate_util.dayjs(date);
    const datePart = value.year() === atTimeDate_util.dayjs().year() ? MONTH_DAY : MONTH_DAY_YEAR;
    return value.format(`${datePart}, ${TIME_OF_DAY}`);
}

exports.atFormatDuration = atFormatDuration;
exports.atGetAbsoluteRangeParts = atGetAbsoluteRangeParts;
exports.atGetRelativeRangeLabel = atGetRelativeRangeLabel;
exports.atGetTimestampLabel = atGetTimestampLabel;
