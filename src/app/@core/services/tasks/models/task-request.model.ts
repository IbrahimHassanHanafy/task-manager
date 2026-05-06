import { ITaskDataTypeEnum } from "./task-data-type.enum";

export interface ITaskRequestModel {
    id?: string;
    taskName: string;
    dataType: ITaskDataTypeEnum;
    amount: number;
    intervalTime: number;
    apiRndPoint: string;
}