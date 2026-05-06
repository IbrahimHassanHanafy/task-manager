import { Routes } from "@angular/router";

export const FEATURES_ROUTES: Routes = [
    {
        path: 'tasks',
        loadChildren: () => import('./tasks/tasks.routes').then(c => c.TASKS_ROUTES),
        title: 'Tasks'
    },
    {
        path: '',
        redirectTo: 'tasks',
        pathMatch: 'full'
    }
]