"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.load = exports.isLoadable = exports.serialize = exports.discriminator = void 0;
const xpath_1 = require("./xpath");
exports.discriminator = 'XpathRangeSelector';
// Offsets count the screen reader labels inside other highlights, and a point inside another highlight is not found.
const findPoint = (path, offset, referenceElement) => (0, xpath_1.getFirstByXPath)(path, offset, referenceElement, xpath_1.getTextLengthCountingScreenReaderText, false);
const getPath = (node, offset, referenceElement) => (0, xpath_1.getXPathForElement)(node, offset, referenceElement, xpath_1.getTextLengthCountingScreenReaderText);
function serialize(range, referenceElement) {
    const [endContainer, endOffset] = getPath(range.endContainer, range.endOffset, referenceElement);
    const [startContainer, startOffset] = getPath(range.startContainer, range.startOffset, referenceElement);
    return {
        endContainer,
        endOffset,
        referenceElementId: referenceElement.id,
        startContainer,
        startOffset,
        type: exports.discriminator,
    };
}
exports.serialize = serialize;
function isLoadable(highlighter, data) {
    const referenceElement = highlighter.getReferenceElement(data.referenceElementId);
    if (!referenceElement) {
        return false;
    }
    const [startContainer] = findPoint(data.startContainer, data.startOffset, referenceElement);
    const [endContainer] = findPoint(data.endContainer, data.endOffset, referenceElement);
    return !!startContainer && !!endContainer;
}
exports.isLoadable = isLoadable;
function load(highlighter, data) {
    const range = highlighter.document.createRange();
    const referenceElement = highlighter.getReferenceElement(data.referenceElementId);
    const [startContainer, startOffset] = findPoint(data.startContainer, data.startOffset, referenceElement);
    const [endContainer, endOffset] = findPoint(data.endContainer, data.endOffset, referenceElement);
    if (startContainer && endContainer) {
        range.setStart(startContainer, startOffset);
        range.setEnd(endContainer, endOffset);
    }
    return range;
}
exports.load = load;
//# sourceMappingURL=index.js.map