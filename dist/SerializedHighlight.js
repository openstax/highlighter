"use strict";
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
Object.defineProperty(exports, "__esModule", { value: true });
const change_case_1 = require("change-case");
const api_1 = require("./api");
const Highlight_1 = require("./Highlight");
const rangeContents_1 = require("./rangeContents");
const serializationStrategies_1 = require("./serializationStrategies");
const XpathRangeSelector_1 = require("./serializationStrategies/XpathRangeSelector");
const XpathRangeSelectorV2_1 = require("./serializationStrategies/XpathRangeSelectorV2");
const mapKeys = (transform, obj) => Object.keys(obj).reduce((result, key) => (Object.assign(Object.assign({}, result), { [transform(key)]: obj[key] })), {});
/**
 * Says whether content saved by an older version matches the loaded contents. Older versions sometimes saved one
 * extra character past the end of the highlight. The content is HTML, so that character may be an entity such as
 * `&nbsp;`.
 */
const matchesSavedContent = (loadedContent, savedContent) => {
    if (loadedContent === savedContent) {
        return true;
    }
    if (!savedContent.startsWith(loadedContent)) {
        return false;
    }
    const extra = savedContent.slice(loadedContent.length);
    return /^&#?\w+;$/.test(extra) || Array.from(extra).length === 1;
};
class SerializedHighlight {
    get data() {
        return this._data;
    }
    get id() {
        return this.data.id;
    }
    get content() {
        return this.data.content;
    }
    /*
     * when (if?) tutor starts using the api, remove this method and
     * pull these property names down through the rest of the logic
     *
     * TODO - support more better api interaction when above
     * refactor happens:
     *   - loop over locationStrategies and pick the best one instead of
     *     the first one
     *   - use location strategy bindings instead of arbitrary mapKeys
     *     or revise swagger definition to properly use oneOf so that it
     *     does it automatically
     */
    static fromApiResponse(highlight) {
        if (!highlight.locationStrategies) {
            throw new Error('highlight with no location strategies');
        }
        if (!highlight.highlightedContent) {
            throw new Error('highlight with no location strategies');
        }
        if (!highlight.anchor) {
            throw new Error('highlight with no location strategies');
        }
        return new SerializedHighlight(Object.assign(Object.assign({}, mapKeys(change_case_1.camelCase, highlight.locationStrategies[0])), { annotation: highlight.annotation, content: highlight.highlightedContent, id: highlight.id, referenceElementId: highlight.anchor, style: highlight.color }));
    }
    constructor(data) {
        this._data = data;
        this.deserializer = (0, serializationStrategies_1.getDeserializer)(data);
    }
    /*
     * when (if?) tutor starts using the api, rename these fields in the rest of the code
     * so that less mapping is necessary
     */
    getApiPayload(highlighter, highlight) {
        const _a = this.data, { id, content, style, annotation, referenceElementId } = _a, serializationData = __rest(_a, ["id", "content", "style", "annotation", "referenceElementId"]);
        const prevHighlight = highlighter.getHighlightBefore(highlight);
        const nextHighlight = highlighter.getHighlightAfter(highlight);
        if (!style) {
            throw new Error('a style is requred to create an api payload');
        }
        if (!(0, api_1.styleIsColor)(style)) {
            throw new Error(`style ${style} doesn't match an api color`);
        }
        return {
            anchor: referenceElementId,
            annotation,
            color: style,
            highlightedContent: content,
            id,
            locationStrategies: [mapKeys(change_case_1.snakeCase, serializationData)],
            nextHighlightId: nextHighlight && nextHighlight.id,
            prevHighlightId: prevHighlight && prevHighlight.id,
        };
    }
    isLoadable(highlighter) {
        return this.deserializer.isLoadable(highlighter);
    }
    /**
     * Says whether this highlight is saved with an XpathRangeSelector that finds its saved content, so it can be
     * saved again as an XpathRangeSelectorV2. Call this before adding the highlight to the page: its own screen
     * reader labels would change where an XpathRangeSelector points.
     */
    shouldMigrateLocation(highlighter) {
        return this.data.type === XpathRangeSelector_1.discriminator
            && this.isLoadable(highlighter)
            && matchesSavedContent((0, rangeContents_1.rangeContentsString)(this.deserializer.load(highlighter)), this.content);
    }
    load(highlighter) {
        const range = this.deserializer.load(highlighter);
        const highlightOptions = highlighter.getHighlightOptions();
        return new Highlight_1.default(range, this.data, highlightOptions);
    }
}
exports.default = SerializedHighlight;
SerializedHighlight.defaultSerializer = XpathRangeSelectorV2_1.serialize;
//# sourceMappingURL=SerializedHighlight.js.map