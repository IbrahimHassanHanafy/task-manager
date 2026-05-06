import { Component, computed, inject, Signal } from '@angular/core';
import { Button } from "primeng/button";
import { IActivityLogModel } from 'src/app/@core/models/activity-log.model';
import { ActiveLog } from 'src/app/@core/services/active-log';

@Component({
  selector: 'app-activity-log',
  imports: [Button],
  templateUrl: './activity-log.html',
  styleUrl: './activity-log.scss',
})
export class ActivityLog {
  private _activeLog = inject(ActiveLog);

  activity:Signal<IActivityLogModel[]> = computed(() => this._activeLog.activeLogs);

  onClearLog() {
    this._activeLog.clear();
  }
}
