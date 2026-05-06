import { Component, input } from '@angular/core';
import { ITaskResponseModel } from 'src/app/@core/services/tasks/models/task-response.model';

@Component({
  selector: 'app-data-viewer-header',
  imports: [],
  templateUrl: './data-viewer-header.html',
  styleUrl: './data-viewer-header.scss',
})
export class DataViewerHeader {
  task = input<ITaskResponseModel | null>();
}
