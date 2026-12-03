import Highlighter from '../Highlighter';
/**
 * Builds a paragraph that specs can draw search results and user highlights on, with the same screen reader labels
 * that REX uses.
 */
export declare const PAGE_TEXT = "Each meter equals roughly three feet, a bit longer than an average step";
export declare const USER_LABELS_LENGTH: number;
/**
 * Returns the text node and offset where `text` starts, looking only at text a reader sees.
 */
export declare const findText: (reference: HTMLElement, text: string) => [Text, number];
export declare const rangeOver: (reference: HTMLElement, text: string) => Range;
export declare const createPage: () => {
    drawSearchResult: (text: string) => void;
    drawUserHighlight: (text: string) => void;
    highlighter: Highlighter;
    reference: HTMLElement;
};
export declare const expectSameRange: (actual: Range, expected: Range) => void;
