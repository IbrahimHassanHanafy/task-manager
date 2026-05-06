import { IUserResponseModel } from "./user-response.model"

export interface IApiUserResponseModel {
    results: IUserResponseModel[]
    info: Info
}

export interface Info {
    seed: string
    results: number
    page: number
    version: string
}