import { Component, computed, inject, Signal } from '@angular/core';
import { ITaskResponseModel } from 'src/app/@core/services/tasks/models/task-response.model';
import { ITaskStatusEnum } from 'src/app/@core/services/tasks/models/task-status.enum';
import { TasksResource } from 'src/app/@core/services/tasks/tasks-resource';
import { ActiveTasks } from './components/active-tasks/active-tasks';
import { DataPipeline } from './components/data-pipeline/data-pipeline';
import { EmptyTask } from './components/empty-task/empty-task';
import { TaskCard } from './components/task-card/task-card';
import { TasksTabs } from './components/tasks-tabs/tasks-tabs';

@Component({
  selector: 'app-tasks',
  imports: [
    DataPipeline,
    EmptyTask,
    TaskCard,
    ActiveTasks,
    TasksTabs
  ],
  templateUrl: './tasks.html',
  styleUrl: './tasks.scss',
})
export class Tasks {
  private tasksResource = inject(TasksResource);

  tasks: Signal<ITaskResponseModel[]> = computed(() => this.tasksResource.tasksS().filter(
    task => task.status === ITaskStatusEnum.Running || task.status === ITaskStatusEnum.Paused
  ))
}
