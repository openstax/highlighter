"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDeserializer = void 0;
const TextPositionSelector = require("./TextPositionSelector");
const XpathRangeSelector = require("./XpathRangeSelector");
const XpathRangeSelectorV2 = require("./XpathRangeSelectorV2");
function getDeserializer(data) {
    switch (data.type) {
        case TextPositionSelector.discriminator:
            return {
                isLoadable: (highlighter) => TextPositionSelector.isLoadable(highlighter, data),
                load: (highlighter) => TextPositionSelector.load(highlighter, data),
            };
        case XpathRangeSelector.discriminator:
            return {
                isLoadable: (highlighter) => XpathRangeSelector.isLoadable(highlighter, data),
                load: (highlighter) => XpathRangeSelector.load(highlighter, data),
            };
        case XpathRangeSelectorV2.discriminator:
            return {
                isLoadable: (highlighter) => XpathRangeSelectorV2.isLoadable(highlighter, data),
                load: (highlighter) => XpathRangeSelectorV2.load(highlighter, data),
            };
        default:
            ((bad) => {
                throw new Error(`not a valid serialization: ${JSON.stringify(bad)}`);
                return null;
            })(data);
            return {
                isLoadable: () => false,
                load: (highlighter) => highlighter.document.createRange(),
            };
    }
}
exports.getDeserializer = getDeserializer;
//# sourceMappingURL=index.js.map