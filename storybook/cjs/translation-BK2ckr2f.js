'use strict';

const ATUI$1 = {
	CANCEL: "Cancel",
	APPLY: "Apply",
	EDIT: "Edit",
	DELETE: "Delete",
	RESET: "Reset",
	CLEAR_SELECTION: "Clear selection",
	CLOSE: "Close",
	CLEAR_ALL: "Clear all",
	SETTINGS: "Settings",
	ENABLED: "Enabled",
	DISABLED: "Disabled",
	SEARCH: "Search",
	CLEAR_SEARCH: "Clear search",
	CHART: {
		LEGEND_OVERFLOW: "and {count} more"
	},
	CHIP_LIST: {
		REMOVE_CHIP: "Remove {chip}",
		CLEAR_ALL: "Clear all chips"
	},
	ON: "On",
	OFF: "Off",
	NO_ITEMS_FOUND: "No Items Found",
	NO_RESULTS_FOUND: "No results found",
	USE: "Use",
	MORE_MATCHES_REFINE_SEARCH: "more matches. Refine your search.",
	NO_OPTIONS_AVAILABLE: "No Options Available",
	NO_PERMISSION_EDIT_SETTING: "You must be an administrator to change the settings",
	STEPPER: {
		PROGRESS: "Progress",
		OPTIONAL: "Optional",
		SKIPPED: "Skipped",
		BACK: "Back",
		NEXT: "Next",
		SUBMIT: "Submit"
	},
	DASHBOARD: {
		WIDGET_ACTIONS: "Widget actions"
	},
	SIDEBAR: {
		TOGGLE: "Toggle sidebar"
	},
	TABLE: {
		ROW_ACTIONS: "Row actions",
		LOADING_DATA: "Loading data...",
		NO_DATA: "No Data",
		SEARCH_BY_KEYWORD: "Search by keyword",
		RELOAD: "Reload",
		RELOAD_UPDATES_AVAILABLE: "Reload (updates available)",
		EXPORT_TO_FILE: "Export to file",
		EXPORT_AS_CSV: "Export as CSV",
		EXPORT_AS_PDF: "Export as PDF",
		MANAGE_COLUMNS: "Manage Columns",
		FILTER_DATA: "Filter data",
		EXCLUDES_COLUMNS: "Excludes: ",
		NO_GLOBAL_SEARCH_COLUMNS: "Cannot search on the column(s) displayed",
		CLEAR_FILTERS: "Clear filters",
		SELECTION: {
			PAGE_SELECTED: "{count} {noun} selected.",
			SELECTED: "{count} {noun} selected.",
			SELECTED_ACROSS_PAGES: "{count} {noun} selected across all pages.",
			SELECT_ALL_MATCHING: "Select all {total} that match this filter",
			SELECT_PAGE_ONLY: "Select all in the current page",
			ALL_MATCHING_SELECTED: "All {total} {noun} matching your filter are selected.",
			ALL_MATCHING_SELECTED_EXCLUDED: "All {count} of {total} {noun} matching your filter are selected.",
			SELECT_ROW: "Select row",
			SELECT_ALL_ON_PAGE: "Select all rows on this page",
			ROW: "row",
			ROWS: "rows"
		},
		PAGINATION: {
			PAGE_SIZE: "Page Size:",
			PAGE_OF: "Page {current} of {total}",
			PAGE: "Page",
			OF: "of",
			TO: "to",
			FIRST_PAGE: "First page",
			PREVIOUS_PAGE: "Previous page",
			NEXT_PAGE: "Next page",
			LAST_PAGE: "Last page"
		},
		FILTER: {
			AND: "AND",
			OR: "OR",
			SELECT_FILTER: "Select Filter",
			SELECT_OPERATOR: "Select Operator",
			SELECT_VALUE: "Select Value",
			ENTER_VALUE: "Enter Value",
			ADD_CONDITION: "Add Condition",
			ADD_GROUP: "Add Group",
			DELETE_GROUP: "Delete Group",
			MATCH: "Match",
			MATCH_SUFFIX: "conditions",
			MATCH_LABEL: "Match conditions",
			MATCH_ALL: "All",
			MATCH_ANY: "Any",
			JOIN_AND: "and",
			JOIN_OR: "or",
			DELETE_CONDITION: "Delete Condition",
			MAX_GROUP_DEPTH: "Groups can go three levels deep",
			CLEAR_ALL: "Clear all",
			CONDITION: "{field} {operator} {value}",
			OPERATORS: {
				IS: "is",
				IS_NOT: "is not",
				CONTAINS: "contains"
			}
		}
	},
	TIME: {
		SELECT_ABSOLUTE_TIME: "Select Absolute time",
		SELECT_RELATIVE_TIME: "Select relative time",
		FROM_DATE: "Start Date",
		TO_DATE: "End Date",
		FROM_TIME: "Start Time",
		TO_TIME: "End Time",
		COMMONLY_USED: "Commonly Used",
		SET_END_DATE_AND_TIME_TO_NOW: "Set end date to now",
		SET_END_DATE_AND_TIME_TO_NOW_DESCRIPTION: "On every refresh this time will be set to the time of the refresh.",
		SECONDS: "Second(s)",
		MINUTES: "Minute(s)",
		HOURS: "Hour(s)",
		DAYS: "Day(s)",
		WEEKS: "Week(s)",
		MONTHS: "Month(s)",
		YEARS: "Year(s)",
		DAY: "Day",
		WEEK: "Week",
		MONTH: "Month",
		YEAR: "Year",
		SELECT_TIME_PERIOD: "Select time period",
		UPDATE_RESULTS: "Update results",
		AGO: "ago",
		NOW: "Now",
		LAST: "Last",
		DURATION_SHORT: {
			DAY: "day",
			DAYS: "days",
			HOUR: "hr",
			HOURS: "hrs",
			MIN: "min",
			MINS: "mins"
		},
		VALIDATION: {
			NON_ZERO: "Please enter a number larger than 0",
			MAX_NUMBER: "Please enter a number lower than {lowerThanValue}",
			MIN_NUMBER: "Please enter a number larger than {min}",
			MIN_DATE: "Date must be after {minDate}",
			MAX_LENGTH: "Maximum length is {num} characters",
			MIN_LENGTH: "Minimum length is {num} {num, plural, =1{character} other{characters}}",
			INVALID_CHARACTERS_SHORTTEXT: "Valid characters are A-Z a-z 0-9 _ -",
			INVALID_CHARACTERS_LONGTEXT: "Valid characters are A-Z a-z 0-9 . _ -",
			MINIMUM_TIME_BETWEEN_DATES: "A minimum of {num} {units} is required",
			DATE_REQUIRED: "Date is required",
			TIME_REQUIRED: "Time is required",
			PLEASE_ENTER_TIME: "Please select a time period",
			INTEGER_ONLY_ERROR: "Please enter integer only",
			FROM_MUST_BE_BEFORE_TO: "From date must be earlier than to date",
			RANGE_TOO_SHORT: "The range must be at least {min}",
			DATE_RANGE: "Enter a date from {min} to {max}",
			DATE_ON_OR_AFTER: "Enter a date on or after {min}",
			DATE_ON_OR_BEFORE: "Enter a date on or before {max}",
			TIME_RANGE: "Enter a time from {min} to {max}",
			TIME_AT_OR_AFTER: "Enter a time at or after {min}",
			TIME_AT_OR_BEFORE: "Enter a time at or before {max}"
		},
		ALL: "All Time",
		ALL_TIME_LABEL: "All Time (No filter applied)",
		RANGE_LABEL: {
			SECONDS_ONE: "Last second",
			SECONDS_OTHER: "Last {value} seconds",
			MINUTES_ONE: "Last minute",
			MINUTES_OTHER: "Last {value} minutes",
			HOURS_ONE: "Last hour",
			HOURS_OTHER: "Last {value} hours",
			DAYS_ONE: "Last day",
			DAYS_OTHER: "Last {value} days",
			WEEKS_ONE: "Last week",
			WEEKS_OTHER: "Last {value} weeks",
			MONTHS_ONE: "Last month",
			MONTHS_OTHER: "Last {value} months",
			YEARS_ONE: "Last year",
			YEARS_OTHER: "Last {value} years"
		},
		TO_SEPARATOR: "to",
		ALL_TIME_SINCE: "All Time (since {date})"
	},
	PROMPT: {
		NO_MESSAGES_YET: "No messages yet",
		START_CONVERSATION: "Start a conversation",
		START_CONVERSATION_DESCRIPTION: "Send a message to begin chatting with the AI assistant",
		AI_ASSISTANT: "AI Assistant",
		ASSISTANT: "Assistant",
		USER: "user",
		TYPE_MESSAGE_PLACEHOLDER: "Type your message here...",
		TYPING: "Typing...",
		CLEAR: "Clear",
		SEND: "Send",
		STOP: "Stop",
		NEW_THREAD: "New Thread",
		MESSAGE_TOO_LONG: "Message is too long ({current}/{max} characters)",
		ERROR_GENERATING_RESPONSE: "An error occurred while generating the response.",
		HELPFUL: "Helpful",
		NOT_HELPFUL: "Not Helpful",
		EDIT: "Edit",
		RETRY: "Retry",
		COPY: "Copy",
		COPIED: "Copied",
		VOTE_UP: "Vote Up",
		VOTE_DOWN: "Vote Down",
		ERROR_MESSAGE: "Message content has exceeded the maximum length, please shorten your message or split it into multiple messages."
	}
};
var en = {
	ATUI: ATUI$1
};

const ATUI = {
	CANCEL: "キャンセル",
	APPLY: "適用",
	EDIT: "編集",
	DELETE: "削除",
	RESET: "リセット",
	CLEAR_SELECTION: "選択解除",
	CLOSE: "閉じる",
	CLEAR_ALL: "すべて消去",
	SETTINGS: "設定",
	ENABLED: "有効",
	DISABLED: "無効",
	SEARCH: "検索",
	CLEAR_SEARCH: "検索をクリア",
	CHART: {
		LEGEND_OVERFLOW: "他{count}件"
	},
	CHIP_LIST: {
		REMOVE_CHIP: "{chip} を削除",
		CLEAR_ALL: "すべてのチップをクリア"
	},
	ON: "オン",
	OFF: "オフ",
	NO_ITEMS_FOUND: "項目がありません。",
	NO_RESULTS_FOUND: "結果がありません。",
	USE: "使用",
	MORE_MATCHES_REFINE_SEARCH: "件以上の候補があります。検索条件を絞り込んでください。",
	NO_OPTIONS_AVAILABLE: "選択可能なオプションがありません。",
	NO_PERMISSION_EDIT_SETTING: "管理者アカウントでのみ設定を変更できます。",
	STEPPER: {
		PROGRESS: "進捗",
		OPTIONAL: "任意",
		SKIPPED: "スキップ",
		BACK: "戻る",
		NEXT: "次へ",
		SUBMIT: "送信"
	},
	DASHBOARD: {
		WIDGET_ACTIONS: "ウィジェットの操作"
	},
	SIDEBAR: {
		TOGGLE: "サイドバーを開閉"
	},
	TABLE: {
		ROW_ACTIONS: "行の操作",
		LOADING_DATA: "データを読み込み中...",
		NO_DATA: "データなし",
		SEARCH_BY_KEYWORD: "キーワードで検索",
		RELOAD: "再読み込み",
		RELOAD_UPDATES_AVAILABLE: "再読み込み（更新あり）",
		EXPORT_TO_FILE: "ファイルに出力",
		EXPORT_AS_CSV: "CSV 出力",
		EXPORT_AS_PDF: "PDF 出力",
		MANAGE_COLUMNS: "列を管理",
		FILTER_DATA: "フィルター",
		EXCLUDES_COLUMNS: "以下を除く: ",
		NO_GLOBAL_SEARCH_COLUMNS: "表示中の列では検索ができません。",
		CLEAR_FILTERS: "フィルターをクリア",
		SELECTION: {
			PAGE_SELECTED: "{count}件の{noun}を選択しました。",
			SELECTED: "{count}件の{noun}を選択しました。",
			SELECTED_ACROSS_PAGES: "全ページで{count}件の{noun}を選択しました。",
			SELECT_ALL_MATCHING: "このフィルターに一致する{total}件をすべて選択",
			SELECT_PAGE_ONLY: "現在のページをすべて選択",
			ALL_MATCHING_SELECTED: "フィルターに一致する{total}件の{noun}をすべて選択しました。",
			ALL_MATCHING_SELECTED_EXCLUDED: "フィルターに一致する{total}件のうち{count}件の{noun}を選択しました。",
			SELECT_ROW: "行を選択",
			SELECT_ALL_ON_PAGE: "このページのすべての行を選択",
			ROW: "行",
			ROWS: "行"
		},
		PAGINATION: {
			PAGE_SIZE: "表示件数:",
			PAGE_OF: "{current} / {total} ページ",
			PAGE: "ページ",
			OF: "/",
			TO: "～",
			FIRST_PAGE: "最初のページ",
			PREVIOUS_PAGE: "前のページ",
			NEXT_PAGE: "次のページ",
			LAST_PAGE: "最後のページ"
		},
		FILTER: {
			AND: "かつ",
			OR: "または",
			SELECT_FILTER: "フィルターを選択",
			SELECT_OPERATOR: "演算子を選択",
			SELECT_VALUE: "値を選択",
			ENTER_VALUE: "値を入力",
			ADD_CONDITION: "条件を追加",
			ADD_GROUP: "グループを追加",
			DELETE_GROUP: "グループを削除",
			MATCH: "",
			MATCH_SUFFIX: "の条件に一致",
			MATCH_LABEL: "条件の一致",
			MATCH_ALL: "すべて",
			MATCH_ANY: "いずれか",
			JOIN_AND: "かつ",
			JOIN_OR: "または",
			DELETE_CONDITION: "条件を削除",
			MAX_GROUP_DEPTH: "グループは3階層までです",
			CLEAR_ALL: "すべて消去",
			CONDITION: "{field}が{value}{operator}",
			OPERATORS: {
				IS: "と一致",
				IS_NOT: "と不一致",
				CONTAINS: "を含む"
			}
		}
	},
	TIME: {
		SELECT_ABSOLUTE_TIME: "日付を指定",
		SELECT_RELATIVE_TIME: "相対的な期間を指定",
		FROM_DATE: "開始日",
		TO_DATE: "終了日",
		FROM_TIME: "開始",
		TO_TIME: "終了",
		COMMONLY_USED: "一般的に使用",
		SET_END_DATE_AND_TIME_TO_NOW: "終了日を現在に指定",
		SET_END_DATE_AND_TIME_TO_NOW_DESCRIPTION: "更新のたびにこの時刻を更新時刻に設定します。",
		SECONDS: "秒",
		MINUTES: "分",
		HOURS: "時間",
		DAYS: "日",
		WEEKS: "週間",
		MONTHS: "か月",
		YEARS: "年",
		DAY: "日",
		WEEK: "週間",
		MONTH: "か月",
		YEAR: "年",
		SELECT_TIME_PERIOD: "期間を選択",
		UPDATE_RESULTS: "結果を更新",
		AGO: "前",
		NOW: "現在",
		LAST: "直近",
		DURATION_SHORT: {
			DAY: "日",
			DAYS: "日",
			HOUR: "時間",
			HOURS: "時間",
			MIN: "分",
			MINS: "分"
		},
		VALIDATION: {
			NON_ZERO: "0 より大きい数値を入力してください。",
			MAX_NUMBER: "{lowerThanValue} より小さい数値を入力してください。",
			MIN_NUMBER: "{min} 以上入力してください。",
			MIN_DATE: "{minDate} 以降の日付を指定してください。",
			MAX_LENGTH: "最大 {num} 文字以下で指定してください。",
			MIN_LENGTH: "最小 {num} 文字以上で指定してください。",
			INVALID_CHARACTERS_SHORTTEXT: "半角英数字（大文字・小文字）、ハイフン（-）、アンダースコア（_）のみ使用できます。",
			INVALID_CHARACTERS_LONGTEXT: "半角英数字（大文字・小文字）、ピリオド（.）、ハイフン（-）、アンダースコア（_）のみ使用できます。",
			MINIMUM_TIME_BETWEEN_DATES: "最低 {num} {units}の期間を指定してください。",
			DATE_REQUIRED: "日付を指定してください。",
			TIME_REQUIRED: "時刻を指定してください。",
			PLEASE_ENTER_TIME: "期間を選択してください。",
			INTEGER_ONLY_ERROR: "整数のみで指定できます。",
			FROM_MUST_BE_BEFORE_TO: "開始日は終了日より前の日付にしてください。",
			RANGE_TOO_SHORT: "{min} 以上の期間を指定してください。",
			DATE_RANGE: "{min}から{max}までの日付を指定してください。",
			DATE_ON_OR_AFTER: "{min} 以降の日付を指定してください。",
			DATE_ON_OR_BEFORE: "{max} 以前の日付を指定してください。",
			TIME_RANGE: "{min}から{max}までの時刻を指定してください。",
			TIME_AT_OR_AFTER: "{min} 以降の時刻を指定してください。",
			TIME_AT_OR_BEFORE: "{max} 以前の時刻を指定してください。"
		},
		ALL: "全期間",
		ALL_TIME_LABEL: "全期間（フィルターなし）",
		RANGE_LABEL: {
			SECONDS_ONE: "直近1秒",
			SECONDS_OTHER: "直近{value}秒",
			MINUTES_ONE: "直近1分",
			MINUTES_OTHER: "直近{value}分",
			HOURS_ONE: "直近1時間",
			HOURS_OTHER: "直近{value}時間",
			DAYS_ONE: "直近1日",
			DAYS_OTHER: "直近{value}日",
			WEEKS_ONE: "直近1週間",
			WEEKS_OTHER: "直近{value}週間",
			MONTHS_ONE: "直近1か月",
			MONTHS_OTHER: "直近{value}か月",
			YEARS_ONE: "直近1年",
			YEARS_OTHER: "直近{value}年"
		},
		TO_SEPARATOR: "から",
		ALL_TIME_SINCE: "全期間（{date}以降）"
	},
	PROMPT: {
		NO_MESSAGES_YET: "まだメッセージがありません",
		START_CONVERSATION: "会話を開始",
		START_CONVERSATION_DESCRIPTION: "AIアシスタントとのチャットを開始するためにメッセージを送信してください",
		AI_ASSISTANT: "AIアシスタント",
		ASSISTANT: "アシスタント",
		USER: "user",
		TYPE_MESSAGE_PLACEHOLDER: "ここにメッセージを入力してください...",
		TYPING: "入力中...",
		CLEAR: "クリア",
		SEND: "送信",
		STOP: "停止",
		NEW_THREAD: "新しいスレッド",
		MESSAGE_TOO_LONG: "メッセージが長すぎます（{current}/{max} 文字）",
		ERROR_GENERATING_RESPONSE: "応答の生成中にエラーが発生しました。",
		HELPFUL: "役に立つ",
		NOT_HELPFUL: "役に立たない",
		EDIT: "編集",
		RETRY: "再試行",
		COPY: "コピー",
		COPIED: "コピー済み",
		VOTE_UP: "高評価",
		VOTE_DOWN: "低評価",
		ERROR_MESSAGE: "メッセージの内容が最大長を超えています。メッセージを短くするか、複数のメッセージに分割してください。"
	}
};
var ja = {
	ATUI: ATUI
};

const bundledTranslations = { en, ja };
function getLocale(element) {
    const closestElement = element.closest('[lang]');
    return closestElement ? closestElement.lang : 'en';
}
async function fetchTranslations(element) {
    return getElementTranslations(element);
}
/**
 * Synchronous translation lookup for the locale of the closest `[lang]`
 * ancestor. A component that loads its strings with this in a synchronous
 * `componentWillLoad()` renders without first waiting on a promise, as it
 * would with `fetchTranslations`.
 */
function getElementTranslations(element) {
    return getTranslations(getLocale(element));
}
/**
 * Fills `{name}` placeholders in a translated string. Translations put the
 * placeholders where each language needs them, so callers must not build these
 * strings by concatenation.
 */
function interpolate(template, values) {
    return template.replace(/\{(\w+)\}/g, (match, key) => key in values ? String(values[key]) : match);
}
/**
 * Synchronous translation lookup by locale string. Normalizes region subtags
 * (e.g. 'en-US' -> 'en') and falls back to English for unsupported locales.
 * Use this when there is no host element to derive the locale from.
 */
function getTranslations(locale) {
    const base = (locale || 'en').split('-')[0];
    return bundledTranslations[base] ?? bundledTranslations['en'];
}

exports.fetchTranslations = fetchTranslations;
exports.getElementTranslations = getElementTranslations;
exports.interpolate = interpolate;
