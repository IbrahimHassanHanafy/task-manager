import { IUserResponseModel } from "src/app/@core/@api/users/models/user-response.model";
import { ITaskRequestModel } from "./task-request.model";
import { ITaskStatusEnum } from "./task-status.enum";

export interface ITaskResponseModel {
    id: string;
    task: ITaskRequestModel;
    status?: ITaskStatusEnum;
    requestName: string;
    requestNumber: number;
    data?: IUserResponseModel[];
}