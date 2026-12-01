"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Highlight_1 = require("./Highlight");
const rangeContents_1 = require("./rangeContents");
const XpathRangeSelector = require("./serializationStrategies/XpathRangeSelector");
const XpathRangeSelectorV2 = require("./serializationStrategies/XpathRangeSelectorV2");
const SerializedHighlight_1 = require("./SerializedHighlight");
const pageWithHighlights_1 = require("./test-utils/pageWithHighlights");
describe('saving a new highlight', () => {
    it('saves an XpathRangeSelectorV2 location', () => {
        const page = (0, pageWithHighlights_1.createPage)();
        const highlight = new Highlight_1.default((0, pageWithHighlights_1.rangeOver)(page.reference, 'roughly'), { content: 'roughly', id: 'new', style: 'yellow' }, page.highlighter.getHighlightOptions());
        const payload = highlight.serialize(page.reference).getApiPayload(page.highlighter, highlight);
        expect(payload.locationStrategies).toEqual([{
                end_container: './text()[1]',
                end_offset: pageWithHighlights_1.PAGE_TEXT.indexOf('roughly') + 'roughly'.length,
                start_container: './text()[1]',
                start_offset: pageWithHighlights_1.PAGE_TEXT.indexOf('roughly'),
                type: 'XpathRangeSelectorV2',
            }]);
    });
});
describe('migrating an XpathRangeSelector location', () => {
    // Saves 'step' the way older versions did, while an earlier highlight was on the page.
    const savedAfterEarlierHighlight = () => {
        const page = (0, pageWithHighlights_1.createPage)();
        page.drawUserHighlight('Each');
        const range = (0, pageWithHighlights_1.rangeOver)(page.reference, 'step');
        return new SerializedHighlight_1.default(Object.assign(Object.assign({}, XpathRangeSelector.serialize(range, page.reference)), { content: 'step', id: 'older', style: 'yellow' }));
    };
    it('saved the older offsets counting the labels', () => {
        expect(savedAfterEarlierHighlight().data).toMatchObject({
            startOffset: pageWithHighlights_1.PAGE_TEXT.indexOf('step') + pageWithHighlights_1.USER_LABELS_LENGTH,
        });
    });
    it('migrates a highlight whose location finds its saved content', () => {
        const serialized = savedAfterEarlierHighlight();
        const page = (0, pageWithHighlights_1.createPage)();
        page.drawUserHighlight('Each');
        expect(serialized.shouldMigrateLocation(page.highlighter)).toBe(true);
    });
    // Saves `text` with an XpathRangeSelector on a page without highlights, with the given saved content.
    const savedOverText = (text, content) => {
        const page = (0, pageWithHighlights_1.createPage)();
        return new SerializedHighlight_1.default(Object.assign(Object.assign({}, XpathRangeSelector.serialize((0, pageWithHighlights_1.rangeOver)(page.reference, text), page.reference)), { content, id: 'older', style: 'yellow' }));
    };
    // Older versions saved one character past the end of a range inside a single text node.
    it('migrates a highlight saved with the character after it', () => {
        expect(savedOverText('average', 'average ').shouldMigrateLocation((0, pageWithHighlights_1.createPage)().highlighter)).toBe(true);
    });
    it('migrates a highlight saved with an HTML entity after it', () => {
        expect(savedOverText('average', 'average&nbsp;').shouldMigrateLocation((0, pageWithHighlights_1.createPage)().highlighter)).toBe(true);
    });
    it('migrates a highlight saved without the character after it', () => {
        expect(savedOverText('average', 'average').shouldMigrateLocation((0, pageWithHighlights_1.createPage)().highlighter)).toBe(true);
    });
    it('migrates a highlight that starts at the beginning of the paragraph', () => {
        const serialized = savedOverText('Each', 'Each ');
        expect(serialized.data).toMatchObject({ startContainer: '.', startOffset: 0 });
        expect(serialized.shouldMigrateLocation((0, pageWithHighlights_1.createPage)().highlighter)).toBe(true);
    });
    it('migrates a highlight followed by a search result', () => {
        const serialized = savedOverText('average ', 'average s');
        const page = (0, pageWithHighlights_1.createPage)();
        page.drawSearchResult('step');
        expect(serialized.shouldMigrateLocation(page.highlighter)).toBe(true);
    });
    it('does not migrate a highlight whose saved content has more than one character after it', () => {
        expect(savedOverText('average', 'average s').shouldMigrateLocation((0, pageWithHighlights_1.createPage)().highlighter)).toBe(false);
    });
    it('does not migrate a highlight whose location finds other text', () => {
        const serialized = savedAfterEarlierHighlight();
        // The earlier highlight was deleted, so the saved offsets point past 'step'.
        const page = (0, pageWithHighlights_1.createPage)();
        expect(serialized.shouldMigrateLocation(page.highlighter)).toBe(false);
    });
    it('does not migrate a highlight whose location cannot be found', () => {
        const serialized = new SerializedHighlight_1.default(Object.assign(Object.assign({}, savedAfterEarlierHighlight().data), { startOffset: pageWithHighlights_1.PAGE_TEXT.length + pageWithHighlights_1.USER_LABELS_LENGTH + 1 }));
        const page = (0, pageWithHighlights_1.createPage)();
        expect(serialized.shouldMigrateLocation(page.highlighter)).toBe(false);
    });
    it('does not migrate an XpathRangeSelectorV2 location', () => {
        const page = (0, pageWithHighlights_1.createPage)();
        const range = (0, pageWithHighlights_1.rangeOver)(page.reference, 'step');
        const serialized = new SerializedHighlight_1.default(Object.assign(Object.assign({}, XpathRangeSelectorV2.serialize(range, page.reference)), { content: (0, rangeContents_1.rangeContentsString)(range), id: 'newer', style: 'yellow' }));
        expect(serialized.shouldMigrateLocation(page.highlighter)).toBe(false);
    });
    it('saves the new location from the highlight after it is on the page', () => {
        const serialized = savedAfterEarlierHighlight();
        const page = (0, pageWithHighlights_1.createPage)();
        page.drawUserHighlight('Each');
        const expectedLocation = XpathRangeSelectorV2.serialize((0, pageWithHighlights_1.rangeOver)(page.reference, 'step'), page.reference);
        page.highlighter.highlight(serialized);
        const loaded = page.highlighter.getHighlight('older');
        if (!loaded) {
            throw new Error('the older highlight did not load');
        }
        expect(loaded.serialize().data).toMatchObject(expectedLocation);
    });
});
//# sourceMappingURL=SerializedHighlight.spec.js.map