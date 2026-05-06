import { NgStyle } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { MeterGroupModule } from 'primeng/metergroup';
import { DataViewerResource } from 'src/app/@core/services/data-viewer';
import { ITaskResponseModel } from 'src/app/@core/services/tasks/models/task-response.model';
import { ITaskStatusEnum } from 'src/app/@core/services/tasks/models/task-status.enum';
import { TasksResource } from 'src/app/@core/services/tasks/tasks-resource';
@Component({
  selector: 'app-task-card',
  imports: [MeterGroupModule, NgStyle, ButtonModule],
  templateUrl: './task-card.html',
  styleUrl: './task-card.scss',
})
export class TaskCard {
  private tasksResource = inject(TasksResource);
  private dataViewerResource = inject(DataViewerResource);
  private router = inject(Router);

  data = input<ITaskResponseModel | undefined>(undefined)
  value: any[] = [{ value: 15, color: 'var(--p-primary-color)' }];

  isPause = computed(() => this.data()?.status === ITaskStatusEnum.Paused);
  isRunning = computed(() => this.data()?.status === ITaskStatusEnum.Running);

  TaskStatusEnum = ITaskStatusEnum;

  onView() {
    this.dataViewerResource.activeId = this.data()?.id;
    this.router.navigateByUrl('tasks/data-viewer');
  }

  onPause() {
    this.tasksResource.pauseTask(this.data()?.id);
  }
  onResume() {
    this.tasksResource.resumeTask(this.data()?.id);
  }

  onRemove() {
    this.tasksResource.removeTask(this.data()?.id);
  }
}
