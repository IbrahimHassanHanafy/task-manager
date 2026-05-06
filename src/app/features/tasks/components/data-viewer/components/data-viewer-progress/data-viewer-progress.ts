import { NgStyle, PercentPipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { ITaskResponseModel } from 'src/app/@core/services/tasks/models/task-response.model';

@Component({
  selector: 'app-data-viewer-progress',
  imports: [
    PercentPipe,
    NgStyle
],
  templateUrl: './data-viewer-progress.html',
  styleUrl: './data-viewer-progress.scss',
})
export class DataViewerProgress {
task = input<ITaskResponseModel | null>();
}
