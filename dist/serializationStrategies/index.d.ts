import Highlighter from '../Highlighter';
import * as TextPositionSelector from './TextPositionSelector';
import * as XpathRangeSelector from './XpathRangeSelector';
import * as XpathRangeSelectorV2 from './XpathRangeSelectorV2';
export type ISerializationData = XpathRangeSelector.IData | XpathRangeSelectorV2.IData | TextPositionSelector.IData;
export interface IDeserializer {
    isLoadable(highlighter: Highlighter): boolean;
    load(highlighter: Highlighter): Range;
}
export declare function getDeserializer(data: ISerializationData): IDeserializer;
