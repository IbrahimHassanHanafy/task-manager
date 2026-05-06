import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./layout/layout').then(c => c.Layout),
        loadChildren: () => import('./features/features.routes').then(m => m.FEATURES_ROUTES)
    },
    {
        path: '**',
        redirectTo: '',
        pathMatch: 'full'
    }
];
