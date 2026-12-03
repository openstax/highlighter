"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.cloneRangeContents = exports.rangeContentsString = void 0;
const dom_1 = require("./dom");
const removeHighlightWrappers_1 = require("./removeHighlightWrappers");
const rangeContentsString = (range) => {
    const fragment = (0, exports.cloneRangeContents)(range);
    const container = document.createElement('div');
    const removeAll = (nodes) => nodes.forEach((element) => element.remove());
    container.appendChild(fragment);
    // handle mml math nodes from mathjax 4
    const mjxContainers = container.querySelectorAll('mjx-container');
    mjxContainers.forEach((mjxContainer) => {
        const mathTag = mjxContainer.querySelector('mjx-assistive-mml math');
        if (mathTag && mjxContainer.parentElement) {
            mjxContainer.parentElement.insertBefore(mathTag, mjxContainer);
        }
    });
    removeAll(container.querySelectorAll('.MathJax,mjx-container'));
    removeAll(container.querySelectorAll('.MathJax_Display'));
    removeAll(container.querySelectorAll('.MathJax_Preview'));
    removeAll(container.querySelectorAll('.MJX_Assistive_MathML'));
    (0, removeHighlightWrappers_1.removeAllHighlights)(container);
    container.querySelectorAll('script[type="math/mml"]').forEach((element) => {
        const template = document.createElement('template');
        template.innerHTML = element.textContent || '';
        const math = template.content.firstChild;
        if (math && element.parentElement) {
            element.parentElement.insertBefore(math, element);
            element.remove();
        }
    });
    return container.innerHTML;
};
exports.rangeContentsString = rangeContentsString;
const cloneRangeContents = (range) => {
    const tableTags = ['TR', 'TBODY', 'TABLE'];
    const fragment = document.createDocumentFragment();
    const getStartNode = () => {
        if (range.commonAncestorContainer.nodeType === 3 /* #text */) {
            return range.commonAncestorContainer.parentNode;
        }
        else if (tableTags.indexOf(range.commonAncestorContainer.nodeName) > -1) {
            return (0, dom_1.default)(range.commonAncestorContainer).closest('table').parentNode;
        }
        else {
            return range.commonAncestorContainer;
        }
    };
    cloneForRange(getStartNode(), range).childNodes.forEach((node) => fragment.appendChild(node.cloneNode(true)));
    return fragment;
};
exports.cloneRangeContents = cloneRangeContents;
function cloneForRange(element, range, foundStart = false) {
    const isStart = (node) => node.parentElement === range.startContainer
        && Array.prototype.indexOf.call(range.startContainer.childNodes, node) === range.startOffset;
    const isEnd = (node) => node.parentElement === range.endContainer
        && Array.prototype.indexOf.call(range.endContainer.childNodes, node) === range.endOffset;
    const result = element.cloneNode();
    if (element.nodeType === 3 /* #text */) {
        if (element === range.startContainer && element === range.endContainer) {
            result.textContent = (element.textContent || '').substring(range.startOffset, range.endOffset);
        }
        else if (element === range.startContainer) {
            result.textContent = (element.textContent || '').substring(range.startOffset);
        }
        else if (element === range.endContainer) {
            result.textContent = (element.textContent || '').substring(0, range.endOffset);
        }
        else {
            result.textContent = element.textContent;
        }
    }
    else {
        let node = element.firstChild;
        let foundEnd;
        while (node && !isEnd(node) && !foundEnd) {
            foundStart = foundStart || isStart(node);
            foundEnd = (0, dom_1.default)(node).isParent(range.endContainer);
            if (foundStart && !foundEnd) {
                const copy = node.cloneNode(true);
                result.appendChild(copy);
            }
            else if (foundStart || (0, dom_1.default)(node).isParent(range.startContainer)) {
                const copy = cloneForRange(node, range, foundStart);
                result.appendChild(copy);
                foundStart = true;
            }
            node = node.nextSibling;
        }
    }
    return result;
}
//# sourceMappingURL=rangeContents.js.map