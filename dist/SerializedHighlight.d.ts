import { Highlight as ApiHighlight, NewHighlight as NewApiHighlight } from './api';
import Highlight, { IHighlightData } from './Highlight';
import Highlighter from './Highlighter';
import { ISerializationData } from './serializationStrategies';
import { serialize as defaultSerializer } from './serializationStrategies/XpathRangeSelectorV2';
type Omit<T, K extends keyof T> = Pick<T, Exclude<keyof T, K>>;
interface IOptionalApiData {
    annotation?: string;
}
type IData = IHighlightData & ISerializationData & IOptionalApiData;
export default class SerializedHighlight {
    get data(): IData;
    get id(): string;
    get content(): string;
    static defaultSerializer: typeof defaultSerializer;
    static fromApiResponse(highlight: ApiHighlight): SerializedHighlight;
    private _data;
    private deserializer;
    constructor(data: IData & {
        [key: string]: any;
    });
    getApiPayload(highlighter: Highlighter, highlight: Highlight): Omit<NewApiHighlight, 'sourceType' | 'sourceId'> & {
        id: string;
    };
    isLoadable(highlighter: Highlighter): boolean;
    /**
     * Says whether this highlight is saved with an XpathRangeSelector that finds its saved content, so it can be
     * saved again as an XpathRangeSelectorV2. Call this before adding the highlight to the page: its own screen
     * reader labels would change where an XpathRangeSelector points.
     */
    shouldMigrateLocation(highlighter: Highlighter): boolean;
    load(highlighter: Highlighter): Highlight;
}
export {};
