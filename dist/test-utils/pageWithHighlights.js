"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.expectSameRange = exports.createPage = exports.rangeOver = exports.findText = exports.USER_LABELS_LENGTH = exports.PAGE_TEXT = void 0;
const Highlight_1 = require("../Highlight");
const Highlighter_1 = require("../Highlighter");
/**
 * Builds a paragraph that specs can draw search results and user highlights on, with the same screen reader labels
 * that REX uses.
 */
exports.PAGE_TEXT = 'Each meter equals roughly three feet, a bit longer than an average step';
const userMessages = {
    'i18n:highlighter:highlight:end': 'End of yellow highlight',
    'i18n:highlighter:highlight:start': 'Start yellow highlight',
    'i18n:highlighter:highlight:start-selected': 'Start selected yellow highlight',
};
const searchMessages = {
    'i18n:highlighter:highlight:end': 'End of search result',
    'i18n:highlighter:highlight:start': 'Start search result',
};
exports.USER_LABELS_LENGTH = userMessages['i18n:highlighter:highlight:start'].length
    + userMessages['i18n:highlighter:highlight:end'].length;
const getElement = (id) => {
    const element = document.getElementById(id);
    if (!element) {
        throw new Error(`no element with id ${id}`);
    }
    return element;
};
const isInsideLabel = (node) => !!node.parentElement && node.parentElement.hasAttribute('data-for-screenreaders');
const findTextNodes = (node) => node.nodeType === Node.TEXT_NODE
    ? [node]
    : Array.prototype.concat.apply([], Array.from(node.childNodes).map(findTextNodes));
/**
 * Returns the text node and offset where `text` starts, looking only at text a reader sees.
 */
const findText = (reference, text) => {
    const node = findTextNodes(reference).find((textNode) => !isInsideLabel(textNode) && textNode.data.includes(text));
    if (!node) {
        throw new Error(`no text node contains ${text}`);
    }
    return [node, node.data.indexOf(text)];
};
exports.findText = findText;
const rangeOver = (reference, text) => {
    const [node, offset] = (0, exports.findText)(reference, text);
    const range = document.createRange();
    range.setStart(node, offset);
    range.setEnd(node, offset + text.length);
    return range;
};
exports.rangeOver = rangeOver;
const createPage = () => {
    document.body.innerHTML = `<div id="highlighter"><p id="reference">${exports.PAGE_TEXT}</p></div>`;
    const container = getElement('highlighter');
    const reference = getElement('reference');
    const highlighter = new Highlighter_1.default(container, { formatMessage: ({ id }) => userMessages[id] });
    const searchHighlighter = new Highlighter_1.default(container, {
        className: 'search-highlight',
        formatMessage: ({ id }) => searchMessages[id],
    });
    const draw = (onHighlighter, text, id) => {
        const highlightData = { content: text, id, style: 'yellow' };
        onHighlighter.highlight(new Highlight_1.default((0, exports.rangeOver)(reference, text), highlightData, onHighlighter.getHighlightOptions()));
    };
    return {
        drawSearchResult: (text) => draw(searchHighlighter, text, `search-${text}`),
        drawUserHighlight: (text) => draw(highlighter, text, `user-${text}`),
        highlighter,
        reference,
    };
};
exports.createPage = createPage;
const expectSameRange = (actual, expected) => {
    expect(actual.startContainer).toBe(expected.startContainer);
    expect(actual.startOffset).toEqual(expected.startOffset);
    expect(actual.endContainer).toBe(expected.endContainer);
    expect(actual.endOffset).toEqual(expected.endOffset);
};
exports.expectSameRange = expectSameRange;
//# sourceMappingURL=pageWithHighlights.js.map