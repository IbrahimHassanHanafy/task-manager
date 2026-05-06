import { Component, computed, inject } from '@angular/core';
import { Button } from "primeng/button";
import { IStatusCountModel } from 'src/app/@core/services/tasks/models/status-count.model';
import { ITaskStatusEnum } from 'src/app/@core/services/tasks/models/task-status.enum';
import { TasksResource } from 'src/app/@core/services/tasks/tasks-resource';

@Component({
  selector: 'app-active-tasks',
  imports: [Button],
  templateUrl: './active-tasks.html',
  styleUrl: './active-tasks.scss',
})
export class ActiveTasks {
  private tasksResource = inject(TasksResource);

  statusCount = computed<IStatusCountModel>(() => {
    return this.tasksResource.tasksS().reduce(
      (acc, task) => {
        acc.total++;

        switch (task.status) {
          case ITaskStatusEnum.Running:
            acc.running++;
            break;

          case ITaskStatusEnum.Paused:
            acc.paused++;
            break;

          case ITaskStatusEnum.Completed:
            acc.completed++;
            break;

          case ITaskStatusEnum.Failed:
            acc.failed++;
            break;
        }

        return acc;
      },
      {
        running: 0,
        paused: 0,
        completed: 0,
        failed: 0,
        total: 0
      } as IStatusCountModel
    );
  });

  onPauseAll() {
    this.tasksResource.pauseAll();
  }
}
