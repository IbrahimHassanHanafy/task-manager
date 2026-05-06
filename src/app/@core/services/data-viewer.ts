import { computed, inject, Injectable, Signal, signal } from '@angular/core';
import { ITaskResponseModel } from './tasks/models/task-response.model';
import { TasksResource } from './tasks/tasks-resource';
import { ITaskStatusEnum } from './tasks/models/task-status.enum';

@Injectable({
  providedIn: 'root',
})
export class DataViewerResource {
  tasksResource = inject(TasksResource);
  activeId$ = signal<string | undefined>(undefined);

  set activeId(id: string | undefined) {
    this.activeId$.set(id);
  }

  dataViewerS: Signal<ITaskResponseModel | undefined> = computed(() => {
    return this.tasksResource.tasksS()
      .filter(task => task.status === ITaskStatusEnum.Running || task.status === ITaskStatusEnum.Paused)
      .find(v => this.activeId$() === v.id);
  })

}
