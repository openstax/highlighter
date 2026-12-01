"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const serializer = require(".");
const pageWithHighlights_1 = require("../../test-utils/pageWithHighlights");
describe('serialize', () => {
    it('leaves out the labels of a search result before the start', () => {
        const page = (0, pageWithHighlights_1.createPage)();
        page.drawSearchResult('meter');
        const data = serializer.serialize((0, pageWithHighlights_1.rangeOver)(page.reference, 'roughly'), page.reference);
        expect(data).toEqual({
            endContainer: './text()[1]',
            endOffset: pageWithHighlights_1.PAGE_TEXT.indexOf('roughly') + 'roughly'.length,
            referenceElementId: 'reference',
            startContainer: './text()[1]',
            startOffset: pageWithHighlights_1.PAGE_TEXT.indexOf('roughly'),
            type: 'XpathRangeSelectorV2',
        });
    });
    it('leaves out the labels of a search result inside the highlight', () => {
        const page = (0, pageWithHighlights_1.createPage)();
        page.drawSearchResult('meter');
        const [startNode, startOffset] = (0, pageWithHighlights_1.findText)(page.reference, 'Each');
        const [endNode, endOffset] = (0, pageWithHighlights_1.findText)(page.reference, 'equals');
        const range = document.createRange();
        range.setStart(startNode, startOffset);
        range.setEnd(endNode, endOffset + 'equals'.length);
        const data = serializer.serialize(range, page.reference);
        expect(data.endContainer).toEqual('./text()[1]');
        expect(data.endOffset).toEqual(pageWithHighlights_1.PAGE_TEXT.indexOf('equals') + 'equals'.length);
    });
    it('saves the same offsets while an earlier highlight is focused', () => {
        const page = (0, pageWithHighlights_1.createPage)();
        page.drawUserHighlight('Each');
        const earlierHighlight = page.highlighter.getHighlight('user-Each');
        if (!earlierHighlight) {
            throw new Error('the earlier highlight was not drawn');
        }
        earlierHighlight.addFocusedStyles();
        const data = serializer.serialize((0, pageWithHighlights_1.rangeOver)(page.reference, 'three'), page.reference);
        expect(data.startOffset).toEqual(pageWithHighlights_1.PAGE_TEXT.indexOf('three'));
    });
});
describe('load', () => {
    it('loads a highlight saved next to a search result on a page without it', () => {
        const pageWithSearch = (0, pageWithHighlights_1.createPage)();
        pageWithSearch.drawSearchResult('meter');
        const data = serializer.serialize((0, pageWithHighlights_1.rangeOver)(pageWithSearch.reference, 'roughly'), pageWithSearch.reference);
        const page = (0, pageWithHighlights_1.createPage)();
        (0, pageWithHighlights_1.expectSameRange)(serializer.load(page.highlighter, data), (0, pageWithHighlights_1.rangeOver)(page.reference, 'roughly'));
    });
    it('loads a highlight saved without search results on a page that has them', () => {
        const pageWithoutSearch = (0, pageWithHighlights_1.createPage)();
        const data = serializer.serialize((0, pageWithHighlights_1.rangeOver)(pageWithoutSearch.reference, 'roughly'), pageWithoutSearch.reference);
        const page = (0, pageWithHighlights_1.createPage)();
        page.drawSearchResult('meter');
        (0, pageWithHighlights_1.expectSameRange)(serializer.load(page.highlighter, data), (0, pageWithHighlights_1.rangeOver)(page.reference, 'roughly'));
    });
    it('loads a highlight saved before an earlier highlight in the same text was made', () => {
        const pageBefore = (0, pageWithHighlights_1.createPage)();
        const data = serializer.serialize((0, pageWithHighlights_1.rangeOver)(pageBefore.reference, 'average'), pageBefore.reference);
        const page = (0, pageWithHighlights_1.createPage)();
        page.drawUserHighlight('Each');
        (0, pageWithHighlights_1.expectSameRange)(serializer.load(page.highlighter, data), (0, pageWithHighlights_1.rangeOver)(page.reference, 'average'));
    });
    it('loads a highlight saved after an earlier highlight that was later deleted', () => {
        const pageWithEarlierHighlight = (0, pageWithHighlights_1.createPage)();
        pageWithEarlierHighlight.drawUserHighlight('Each');
        const data = serializer.serialize((0, pageWithHighlights_1.rangeOver)(pageWithEarlierHighlight.reference, 'average'), pageWithEarlierHighlight.reference);
        const page = (0, pageWithHighlights_1.createPage)();
        (0, pageWithHighlights_1.expectSameRange)(serializer.load(page.highlighter, data), (0, pageWithHighlights_1.rangeOver)(page.reference, 'average'));
    });
    it('loads a highlight that starts inside a search result drawn after it was saved', () => {
        const pageWithoutSearch = (0, pageWithHighlights_1.createPage)();
        const [savedNode, savedOffset] = (0, pageWithHighlights_1.findText)(pageWithoutSearch.reference, 'ter equals');
        const savedRange = document.createRange();
        savedRange.setStart(savedNode, savedOffset);
        savedRange.setEnd(savedNode, savedOffset + 'ter equals'.length);
        const data = serializer.serialize(savedRange, pageWithoutSearch.reference);
        const page = (0, pageWithHighlights_1.createPage)();
        page.drawSearchResult('meter');
        const [hitNode, hitOffset] = (0, pageWithHighlights_1.findText)(page.reference, 'meter');
        const [endNode, endOffset] = (0, pageWithHighlights_1.findText)(page.reference, 'equals');
        const expected = document.createRange();
        expected.setStart(hitNode, hitOffset + 'me'.length);
        expected.setEnd(endNode, endOffset + 'equals'.length);
        (0, pageWithHighlights_1.expectSameRange)(serializer.load(page.highlighter, data), expected);
    });
    it('loads a highlight that ends inside a search result drawn after it was saved', () => {
        const pageWithoutSearch = (0, pageWithHighlights_1.createPage)();
        const [savedNode, savedOffset] = (0, pageWithHighlights_1.findText)(pageWithoutSearch.reference, 'ch me');
        const savedRange = document.createRange();
        savedRange.setStart(savedNode, savedOffset);
        savedRange.setEnd(savedNode, savedOffset + 'ch me'.length);
        const data = serializer.serialize(savedRange, pageWithoutSearch.reference);
        const page = (0, pageWithHighlights_1.createPage)();
        page.drawSearchResult('meter');
        const [startNode, startOffset] = (0, pageWithHighlights_1.findText)(page.reference, 'ch ');
        const [hitNode, hitOffset] = (0, pageWithHighlights_1.findText)(page.reference, 'meter');
        const expected = document.createRange();
        expected.setStart(startNode, startOffset);
        expected.setEnd(hitNode, hitOffset + 'me'.length);
        (0, pageWithHighlights_1.expectSameRange)(serializer.load(page.highlighter, data), expected);
    });
    it('loads a highlight that was saved and loaded starting inside the same search result', () => {
        const pageWithSearch = (0, pageWithHighlights_1.createPage)();
        pageWithSearch.drawSearchResult('meter');
        const range = (reference) => {
            const [hitNode, hitOffset] = (0, pageWithHighlights_1.findText)(reference, 'meter');
            const [endNode, endOffset] = (0, pageWithHighlights_1.findText)(reference, 'equals');
            const result = document.createRange();
            result.setStart(hitNode, hitOffset + 'me'.length);
            result.setEnd(endNode, endOffset + 'equals'.length);
            return result;
        };
        const data = serializer.serialize(range(pageWithSearch.reference), pageWithSearch.reference);
        const page = (0, pageWithHighlights_1.createPage)();
        page.drawSearchResult('meter');
        (0, pageWithHighlights_1.expectSameRange)(serializer.load(page.highlighter, data), range(page.reference));
    });
    it('loads a highlight that starts inside a search result inside another highlight', () => {
        const pageBefore = (0, pageWithHighlights_1.createPage)();
        const [savedNode, savedOffset] = (0, pageWithHighlights_1.findText)(pageBefore.reference, 'ter equals roughly');
        const savedRange = document.createRange();
        savedRange.setStart(savedNode, savedOffset);
        savedRange.setEnd(savedNode, savedOffset + 'ter equals roughly'.length);
        const data = serializer.serialize(savedRange, pageBefore.reference);
        const page = (0, pageWithHighlights_1.createPage)();
        page.drawUserHighlight('Each meter equals');
        page.drawSearchResult('meter');
        const [hitNode, hitOffset] = (0, pageWithHighlights_1.findText)(page.reference, 'meter');
        const [endNode, endOffset] = (0, pageWithHighlights_1.findText)(page.reference, 'roughly');
        const expected = document.createRange();
        expected.setStart(hitNode, hitOffset + 'me'.length);
        expected.setEnd(endNode, endOffset + 'roughly'.length);
        expect(page.reference.querySelector('[data-highlight-id="user-Each meter equals"] .search-highlight')).not.toBe(null);
        (0, pageWithHighlights_1.expectSameRange)(serializer.load(page.highlighter, data), expected);
    });
    it('returns an empty range when the reference element is missing', () => {
        const page = (0, pageWithHighlights_1.createPage)();
        const data = serializer.serialize((0, pageWithHighlights_1.rangeOver)(page.reference, 'roughly'), page.reference);
        const range = serializer.load(page.highlighter, Object.assign(Object.assign({}, data), { referenceElementId: 'missing' }));
        expect(range.startContainer).toBe(null);
    });
});
describe('isLoadable', () => {
    const data = {
        endContainer: './text()[1]',
        endOffset: 4,
        referenceElementId: 'reference',
        startContainer: './text()[1]',
        startOffset: 0,
        type: 'XpathRangeSelectorV2',
    };
    it('returns true when both ends are found', () => {
        const page = (0, pageWithHighlights_1.createPage)();
        expect(serializer.isLoadable(page.highlighter, data)).toBe(true);
    });
    it('returns false when the reference element is missing', () => {
        const page = (0, pageWithHighlights_1.createPage)();
        expect(serializer.isLoadable(page.highlighter, Object.assign(Object.assign({}, data), { referenceElementId: 'missing' }))).toBe(false);
    });
    it('returns false when an end is past the text', () => {
        const page = (0, pageWithHighlights_1.createPage)();
        expect(serializer.isLoadable(page.highlighter, Object.assign(Object.assign({}, data), { endOffset: pageWithHighlights_1.PAGE_TEXT.length + 1 }))).toBe(false);
    });
});
//# sourceMappingURL=index.spec.js.map