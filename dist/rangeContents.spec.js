"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const rangeContents_1 = require("./rangeContents");
const pageWithHighlights_1 = require("./test-utils/pageWithHighlights");
describe('rangeContentsString', () => {
    it('returns the text of a range inside a single text node, without the character after it', () => {
        const page = (0, pageWithHighlights_1.createPage)();
        expect((0, rangeContents_1.rangeContentsString)((0, pageWithHighlights_1.rangeOver)(page.reference, 'average'))).toEqual('average');
    });
});
//# sourceMappingURL=rangeContents.spec.js.map