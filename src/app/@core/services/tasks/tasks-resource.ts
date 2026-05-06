import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal, WritableSignal } from '@angular/core';
import { Subscription, switchMap, takeWhile, tap, timer } from 'rxjs';
import { IApiUserResponseModel } from '../../@api/users/models/api-user-response.model';
import { ActiveLog } from '../active-log';
import { ITaskRequestModel } from './models/task-request.model';
import { ITaskResponseModel } from './models/task-response.model';
import { ITaskStatusEnum } from './models/task-status.enum';

@Injectable({
  providedIn: 'root',
})
export class TasksResource {
  private activeLog = inject(ActiveLog);
  private http = inject(HttpClient);
  private taskId = signal<number>(0);
  private taskSubscriptions = new Map<string, Subscription>();

  tasksS: WritableSignal<ITaskResponseModel[]> = signal<ITaskResponseModel[]>([]);

  get tasks() {
    return this.tasksS?.()
  }

  add(value: ITaskRequestModel) {
    const newTask: ITaskResponseModel = {
      id: 'UId' + this.taskId(),
      task: value,
      data: [],
      requestNumber: 0,
      requestName: '',
      status: ITaskStatusEnum.Running
    }
    this.activeLog.add(`${value.taskName} - GET ${value.amount} ${value.dataType} ( ${value.amount} ${value.dataType} every ${value.intervalTime}s)`);
    this.taskId.update(pre => ++pre);
    this.onStartTask(newTask);
  }

  pauseAll() {
    this.taskSubscriptions.forEach(sub => sub.unsubscribe());
    this.taskSubscriptions.clear();
    this.tasksS.update(pre => pre.map(task => ({ ...task, status: ITaskStatusEnum.Paused })));
    this.activeLog.add('all tasks are paused');
  }

  pauseTask(id?: string) {
    if (!id) return;
    const task = this.tasks.find(v => v.id === id);
    if (!task) return;
    this.tasksS.update(prev =>
      prev.map((item) => (item.id === id ? { ...item, status: ITaskStatusEnum.Paused } : item))
    );
    this.activeLog.add(`${task.task.taskName} - GET ${task.task.amount} ${task.task.dataType} ( paused )`)

    this.taskSubscriptions.get(id)?.unsubscribe();
  }


  resumeTask(id?: string) {
    if (!id) return;
    const task = this.tasks.find(v => v.id === id);
    if (!task) return;
    this.tasksS.update(prev =>
      prev.map((item) => (item.id === id ? { ...item, status: ITaskStatusEnum.Running } : item))
    );
    this.activeLog.add(`${task.task.taskName} - GET ${task.task.amount} ${task.task.dataType} ( resumed)`);
    this.start(task);
  }

  removeTask(id?: string) {
    if (!id) return;
    const task = this.tasks.find(v => v.id === id);
    if (!task) { return };
    this.activeLog.add(`${task.task.taskName} - GET ${task.task.amount} ${task.task.dataType} ( removed )`)
    this.tasksS.update(pre => pre.map(item => item.id === id ? { ...item, status: ITaskStatusEnum.Failed } : item));
    this.taskSubscriptions.get(id)?.unsubscribe();
    this.taskSubscriptions.delete(id);
  }

  onStartTask(task: ITaskResponseModel) {
    this.activeLog.add(`${task.task.taskName} - GET ${task.task.amount} ${task.task.dataType} ( started )`);
    this.start(task);
  }


  start(task: ITaskResponseModel) {
    const existing = this.tasksS().some(t => t.id === task.id);
    if (!existing) {
      this.tasksS.update(prev => [task, ...prev]);
    }

    const delay = task.task.intervalTime * 1000;
    const max = task.task.amount;
    let counter = task.requestNumber ?? 0;

    this.taskSubscriptions.get(task.id)?.unsubscribe();

    const sub = timer(0, delay).pipe(
      takeWhile(() => counter < max),
      switchMap(() => this.fetch(task.task.apiRndPoint)),
      tap(() => counter++)
    ).subscribe({
      next: (res) => this.apply(task, res, counter),
      complete: () => this.complete(task)
    });

    this.taskSubscriptions.set(task.id, sub);
  }

  private fetch(url: string) {
    return this.http.get<IApiUserResponseModel>(url);
  }

  private apply(task: ITaskResponseModel, res: IApiUserResponseModel, counter: number) {
    const { data, requestName } = this.mapResponse(task, res);
    this.tasksS.update(prev =>
      prev.map(item => {
        if (item.id !== task.id) return item;
        return {
          ...item,
          requestNumber: counter,
          data: [...data, ...(item.data ?? [])],
          requestName
        };
      })
    );

    this.log(`${task.task.taskName} [${counter}/${task.task.amount}] ${requestName}`);
  }

  private mapResponse(task: ITaskResponseModel, res: IApiUserResponseModel) {
    const response = Array.isArray(res) ? res : res?.results;
    const first = response?.[0];
    return {
      data: response ?? [],
      requestName: first ? `${first?.name?.first ?? ''} ${first?.name?.last ?? ''} ${first?.title ?? ''} ` : ''
    };
  }

  private complete(task: ITaskResponseModel) {
    this.taskSubscriptions.delete(task.id);

    this.tasksS.update(prev =>
      prev.map(item =>
        item.id === task.id
          ? { ...item, status: ITaskStatusEnum.Completed }
          : item
      )
    );

    this.log(`${task.task.taskName} completed`);
  }

  private log(msg: string) {
    this.activeLog.add(msg);
  }

  resumeAll() {
    const tasks = this.tasksS();
    this.tasksS.update(prev =>
      prev.map(task => ({ ...task, status: ITaskStatusEnum.Running })));

    tasks.filter(t => t.status === ITaskStatusEnum.Paused).forEach(task => this.start(task));
    this.activeLog.add('all tasks are resumed');
  }

  removeAll() {
    this.tasksS.set([]);
    this.tasksS.set([]);
    this.activeLog.add('all tasks deleted');
    this.taskSubscriptions.forEach(sub => sub.unsubscribe());
    this.taskSubscriptions.clear();
  }

}
