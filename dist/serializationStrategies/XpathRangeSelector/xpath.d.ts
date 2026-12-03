type MeasureTextLength = (node: Node) => number;
/**
 * Returns the length of the text a reader sees in this node, which leaves out screen reader labels.
 * XpathRangeSelectorV2 counts text offsets this way, because the labels change with what is on the page
 * (search results, which highlight is focused, highlight colors).
 */
export declare const getVisibleTextLength: (node: Node) => number;
/**
 * Returns the length of all text in this node, including screen reader labels. XpathRangeSelector counts text
 * offsets this way.
 */
export declare const getTextLengthCountingScreenReaderText: (node: Node) => number;
export declare function getXPathForElement(targetElement: Node, offset: number, reference: HTMLElement, getTextLength?: MeasureTextLength): [string, number];
export declare function getFirstByXPath(path: string, offset: number, referenceElement: HTMLElement, getTextLength?: MeasureTextLength, findTextInsideHighlights?: boolean): [HTMLElement | null, number];
export {};
