import { Injectable, signal, WritableSignal } from '@angular/core';
import { IActivityLogModel } from '../models/activity-log.model';

@Injectable({
  providedIn: 'root',
})
export class ActiveLog {
  private activeLogS: WritableSignal<IActivityLogModel[]> = signal<IActivityLogModel[]>([]);

  get activeLogs() {
    return this.activeLogS?.()
  }

  add(description: string) {
    this.activeLogS.update((prev: IActivityLogModel[]) => [{
      logDate: new Date().toLocaleTimeString(),
      description
    }, ...prev]);
  }

  clear() {
    this.activeLogS.set([]);
  }
}
