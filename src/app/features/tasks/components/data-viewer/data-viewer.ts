import { Component, computed, inject } from '@angular/core';
import { Button } from "primeng/button";
import { DataViewerResource } from 'src/app/@core/services/data-viewer';
import { ITaskStatusEnum } from 'src/app/@core/services/tasks/models/task-status.enum';
import { TasksResource } from 'src/app/@core/services/tasks/tasks-resource';
import { DataViewerHeader } from './components/data-viewer-header/data-viewer-header';
import { DataViewerList } from './components/data-viewer-list/data-viewer-list';
import { DataViewerProgress } from './components/data-viewer-progress/data-viewer-progress';

@Component({
  selector: 'app-data-viewer',
  imports: [Button,DataViewerHeader,DataViewerProgress,DataViewerList],
  templateUrl: './data-viewer.html',
  styleUrl: './data-viewer.scss',
})
export class DataViewer  {
  private dataViewer = inject(DataViewerResource);
  private taskResource = inject(TasksResource);
  data = computed(() => this.dataViewer.dataViewerS());
  isPause = computed(() => this.dataViewer.dataViewerS()?.status === ITaskStatusEnum.Paused);
  isRunning = computed(() => this.dataViewer.dataViewerS()?.status === ITaskStatusEnum.Running);

  onPause() {
    this.taskResource.pauseTask(this.data()?.id)
  }

  onResume() {
    this.taskResource.resumeTask(this.data()?.id)
  }

  onRemove() {
    this.taskResource.removeTask(this.data()?.id)
  }
}
