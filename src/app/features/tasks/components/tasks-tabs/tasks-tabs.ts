import { Component, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';
import { TabsModule } from 'primeng/tabs';
import { filter } from 'rxjs';
import { TASK_TABS } from './task-tabs.data';

@Component({
  selector: 'app-tasks-tabs',
  imports: [RouterOutlet, TabsModule, RouterLink],
  templateUrl: './tasks-tabs.html',
  styleUrl: './tasks-tabs.scss',
})
export class TasksTabs {
  router = inject(Router);
  selectedTab: string = 'add';

  tabs = TASK_TABS;

  constructor() {
    this.syncTabWithUrl();
  }

  private syncTabWithUrl() {
    this.router.events
      .pipe(
        filter((e): e is NavigationEnd => e instanceof NavigationEnd),
        takeUntilDestroyed()
      )
      .subscribe(() => {
        this.selectedTab = this.router.url.split('/').pop() ?? 'add';
      });

    this.selectedTab = this.router.url.split('/').pop() ?? 'add';
  }
}