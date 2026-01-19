import { Routes } from '@angular/router'
import { canActivateAuth } from './auth/access-guard'

export const routes: Routes = [
    { path: 'login', loadComponent: () => import('./login-page/login-page').then((c) => c.LoginPage) },
    {
        path: '',
        loadComponent: () => import('./main-layout/main-layout').then((c) => c.MainLayout),
        canActivate : [canActivateAuth],
        children: [
            // { path: 'login', loadComponent: () => import('./login-page/login-page').then((c) => c.LoginPage) },
            { path : 'home'          , loadComponent: () => import('./home/home').then((c) => c.Home) },
            { path: 'okeiList'       , loadComponent: () => import('./okei-list/okei-list').then((c) => c.OkeiList) },
            { path: 'stockList'      , loadComponent: () => import('./stock-list/stock-list').then((c) => c.StockList) },
            { path: 'prodSiteList'   , loadComponent: () => import('./prod-site-list/prod-site-list').then((c) => c.ProdSiteList) },
            { path: 'componentsFound', loadComponent: () => import('./compname/components-found/components-found').then((c) => c.ComponentsFound) },
            { path: 'componentInSavedListIn', loadComponent: () => import('./compname/components-found/components-found-prod/component-in-saved-list-in/component-in-saved-list-in').then((c) => c.ComponentInSavedListIn ) },
            { path: '**'             , loadComponent: () => import('./not-found/not-found').then((c) => c.NotFound) },
        ]
    },
    { path: '**', loadComponent: () => import('./not-found/not-found').then((c) => c.NotFound) },
]
