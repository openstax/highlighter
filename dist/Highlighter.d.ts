import Highlight, { IHighlightData, IOptions as HighlightOptions } from './Highlight';
import SerializedHighlight from './SerializedHighlight';
export declare const ON_SELECT_DELAY = 300;
interface IOptions {
    snapCode?: boolean;
    snapTableRows?: boolean;
    snapMathJax?: boolean;
    snapWords?: boolean;
    className?: string;
    skipIDsBy?: RegExp;
    formatMessage: (descriptor: {
        id: string;
    }, values: {
        style: IHighlightData['style'];
    }) => string;
    onClick?: (highlight: Highlight | undefined, event: MouseEvent) => void;
    onSelect?: (highlights: Highlight[], newHighlight?: Highlight) => void;
    onFocusIn?: (highlight: Highlight) => void;
    onFocusOut?: (highlight: Highlight) => void;
    tabbable?: boolean;
}
export default class Highlighter {
    readonly container: HTMLElement;
    private highlights;
    private options;
    private reportedRange;
    private snappedRange;
    private lastMouseDown;
    private focusInHandler;
    private focusOutHandler;
    constructor(container: HTMLElement, options: IOptions);
    unmount(): void;
    eraseAll: () => void;
    teardown: () => void;
    erase: (highlight: Highlight) => void;
    highlight(highlight?: Highlight | SerializedHighlight): void;
    getHighlight(id: string): Highlight | undefined;
    getReferenceElement(id: string): HTMLElement | null;
    getHighlightFromElement(el: Element): Highlight | null | undefined;
    /**
     * @param except a highlight to leave as it is, because it is about to be focused. Resetting it and then
     * focusing it again changes the focused start span twice, and a screen reader speaks each change.
     */
    clearFocusedStyles(except?: Highlight): void;
    getHighlights(): Highlight[];
    getHighlightOptions(): HighlightOptions;
    getOrderedHighlights(): Highlight[];
    getHighlightBefore(target: Highlight): Highlight | undefined;
    getHighlightAfter(target: Highlight): Highlight | undefined;
    get document(): Document;
    setSnapValues(value: boolean): void;
    private snapSelection;
    private debouncedSnapSelection;
    private debouncedOnSelect;
    private onSelectionChange;
    private onClickHandler;
    private onFocusHandler;
    private onClick;
    private onMouseDown;
    private onMouseUp;
    private isReselection;
    private canSelectTextAt;
    private onKeyUp;
    private onSelect;
    private compareRanges;
}
export {};
