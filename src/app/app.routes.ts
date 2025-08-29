import { RouterModule, ExtraOptions, Routes } from '@angular/router';

import { LoginPageComponent }       from './login-page/login-page.component';
import { InfoComponent }            from './info/info.component';
import { MainLayoutComponent }      from './main-layout/main-layout.component';
import { HomeComponent }            from './home/home.component';
import { OkeiListComponent }        from './okei-list/okei-list.component';
import { ComponentsFoundComponent } from './components-found/components-found.component';
import { ModulesFoundComponent }    from './modules-found/modules-found.component';
import { PackingHistoryComponent }  from './packing-history/packing-history.component';
import { StockListComponent }       from './stock-list/stock-list.component';
import { ProdSiteListComponent }    from './prod-site-list/prod-site-list.component';
import { AboutComponent }           from './about/about.component';
import { NotFoundComponent }        from './not-found/not-found.component';
import { canActivateAuth }          from './services/access.guard';

export const routes: Routes = [ { path: 'login', component: LoginPageComponent }
                              , { path: 'info',  component: InfoComponent }
                              , { path          : 'packingHistory/:moduleID'
                                , component     : PackingHistoryComponent
                                , canActivate   : [canActivateAuth]
                                }
                              , { path: ''
                                , component: MainLayoutComponent
                                , children: [ { path: ''                , component: HomeComponent }
                                            , { path: 'okeiList'        , component: OkeiListComponent }
                                            , { path: 'stockList'       , component: StockListComponent }
                                            , { path: 'prodSiteList'    , component: ProdSiteListComponent }
                                            , { path: 'home'            , component: HomeComponent }
                                            , { path: 'about'           , component: AboutComponent }
                                            , { path: 'componentsFound' , component: ComponentsFoundComponent  }
                                            , { path: 'modulesFound'    , component: ModulesFoundComponent }
                                            , { path: '**'              , component: NotFoundComponent }
                                            ]
                                , canActivate : [canActivateAuth]
                                }
                              //, { path: 'login', component: LoginPageComponent }
                              ];
                            /*
export const routes: Routes = [ { path: ''      , component: HomeComponent }
                              , { path: 'home'  , component: HomeComponent }
                              , { path: 'about' , component: AboutComponent }
                              , { path: '**'    , component: NotFoundComponent }
                              ];*/
                              
export const routerOptions: ExtraOptions = {
  onSameUrlNavigation: 'reload' // or 'ignore' (default)
};                              