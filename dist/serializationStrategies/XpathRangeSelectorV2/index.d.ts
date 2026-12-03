import Highlighter from '../../Highlighter';
/**
 * Same as XpathRangeSelector, except that text offsets leave out the hidden screen reader labels inside other
 * highlights. Those labels depend on what else is on the page, so offsets that count them can point to the wrong
 * text when the page loads with different highlights or search results.
 */
export declare const discriminator = "XpathRangeSelectorV2";
export interface IData {
    type: 'XpathRangeSelectorV2';
    referenceElementId: string;
    startContainer: string;
    startOffset: number;
    endContainer: string;
    endOffset: number;
}
export declare function serialize(range: Range, referenceElement: HTMLElement): IData;
export declare function isLoadable(highlighter: Highlighter, data: IData): boolean;
export declare function load(highlighter: Highlighter, data: IData): Range;
