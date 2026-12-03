"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.load = exports.isLoadable = exports.serialize = exports.discriminator = void 0;
const xpath_1 = require("../XpathRangeSelector/xpath");
/**
 * Same as XpathRangeSelector, except that text offsets leave out the hidden screen reader labels inside other
 * highlights. Those labels depend on what else is on the page, so offsets that count them can point to the wrong
 * text when the page loads with different highlights or search results.
 */
exports.discriminator = 'XpathRangeSelectorV2';
function serialize(range, referenceElement) {
    const [endContainer, endOffset] = (0, xpath_1.getXPathForElement)(range.endContainer, range.endOffset, referenceElement);
    const [startContainer, startOffset] = (0, xpath_1.getXPathForElement)(range.startContainer, range.startOffset, referenceElement);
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
const findBoundaries = (referenceElement, data) => ({
    end: (0, xpath_1.getFirstByXPath)(data.endContainer, data.endOffset, referenceElement),
    start: (0, xpath_1.getFirstByXPath)(data.startContainer, data.startOffset, referenceElement),
});
function isLoadable(highlighter, data) {
    const referenceElement = highlighter.getReferenceElement(data.referenceElementId);
    if (!referenceElement) {
        return false;
    }
    const { start: [startContainer], end: [endContainer] } = findBoundaries(referenceElement, data);
    return !!startContainer && !!endContainer;
}
exports.isLoadable = isLoadable;
function load(highlighter, data) {
    const range = highlighter.document.createRange();
    const referenceElement = highlighter.getReferenceElement(data.referenceElementId);
    if (!referenceElement) {
        return range;
    }
    const { start: [startContainer, startOffset], end: [endContainer, endOffset] } = findBoundaries(referenceElement, data);
    if (startContainer && endContainer) {
        range.setStart(startContainer, startOffset);
        range.setEnd(endContainer, endOffset);
    }
    return range;
}
exports.load = load;
//# sourceMappingURL=index.js.map