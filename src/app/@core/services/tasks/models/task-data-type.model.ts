import { ITaskDataTypeEnum } from "./task-data-type.enum";

export interface ITaskDataTypeModel {
    icon?: string;
    type: ITaskDataTypeEnum,
    endPoint: string,
    label: string
}