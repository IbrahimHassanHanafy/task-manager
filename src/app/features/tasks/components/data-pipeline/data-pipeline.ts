import { Component, computed, inject, Signal } from '@angular/core';
import { ITaskStatusEnum } from 'src/app/@core/services/tasks/models/task-status.enum';
import { TasksResource } from 'src/app/@core/services/tasks/tasks-resource';

@Component({
  selector: 'app-data-pipeline',
  imports: [],
  templateUrl: './data-pipeline.html',
  styleUrl: './data-pipeline.scss',
})
export class DataPipeline {
  private tasksResource = inject(TasksResource);

  tasksCount: Signal<number> = computed(() => this.tasksResource.tasksS()
    .filter(task => task.status === ITaskStatusEnum.Running).length)
}
