import { Routes } from "@angular/router";

export const TASKS_ROUTES: Routes = [
    {
        path: '',
        loadComponent: () => import('./tasks').then(c => c.Tasks),
        children: [
            {
                path: 'add',
                loadComponent: () => import('./components/add-task/add-task').then(c => c.AddTask)
            },
            {
                path: 'data-viewer',
                loadComponent: () => import('./components/data-viewer/data-viewer').then(c => c.DataViewer)
            },
            {
                path: 'activity-log',
                loadComponent: () => import('./components/activity-log/activity-log').then(c => c.ActivityLog)
            },
            {
                path: '',
                redirectTo: 'add',
                pathMatch: 'full'
            }
        ]
    }
]