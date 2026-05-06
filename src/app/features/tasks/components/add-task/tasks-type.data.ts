import { ITaskDataTypeEnum } from "src/app/@core/services/tasks/models/task-data-type.enum";
import { ITaskDataTypeModel } from "src/app/@core/services/tasks/models/task-data-type.model";

export const DATA_TYPE_OPTIONS: ITaskDataTypeModel[] = [
    {
        label: 'Users',
        type: ITaskDataTypeEnum.Users,
        icon: 'pi pi-users',
        endPoint: 'https://randomuser.me/api/'
    },
    {
        label: 'Posts',
        type: ITaskDataTypeEnum.Posts,
        endPoint: 'https://jsonplaceholder.typicode.com/posts',
        icon: 'pi pi-file'
    },
    {
        label: 'Photos',
        type: ITaskDataTypeEnum.Photos,
        endPoint: 'https://jsonplaceholder.typicode.com/photos',
        icon: 'pi pi-image'
    }
];