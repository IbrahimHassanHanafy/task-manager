import { ITaskDataTypeEnum } from 'src/app/@core/services/tasks/models/task-data-type.enum';
import { NgClass } from '@angular/common';
import { Component, input } from '@angular/core';
import { ITaskResponseModel } from 'src/app/@core/services/tasks/models/task-response.model';

@Component({
  selector: 'app-data-viewer-list',
  imports: [NgClass],
  templateUrl: './data-viewer-list.html',
  styleUrl: './data-viewer-list.scss',
})
export class DataViewerList {
  task = input<ITaskResponseModel | null>();
  TaskDataTypeEnum = ITaskDataTypeEnum;

}
