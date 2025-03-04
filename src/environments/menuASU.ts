import { BehaviorSubject } from "rxjs";

export class MenuNode {

    children: BehaviorSubject<MenuNode[]>;

    constructor ( public item   : string
                , children?     : MenuNode[]
                , public type?  : string
                )  {
      this.children = new BehaviorSubject ( children === undefined ? [] : children );
    }
}

export const menuASU = [ new MenuNode ( 'menu.phrase.projectList', [], 'projectModuleList' )
                       , new MenuNode ( 'menu.phrase.okeiList', [], 'okeiList' )
                       , new MenuNode ( 'menu.phrase.stockList', [], 'stockList' )
                       , new MenuNode ( 'menu.phrase.prodSiteList', [], 'prodSiteList' )
                       , new MenuNode ( 'menu.phrase.compsList'
                                       , [ new MenuNode ( 'menu.phrase.compSearch'
                                                         , [ new MenuNode ( ''
                                                                           , []
                                                                           , 'compNameSearchForm'
                                                                           )
                                                           ]
                                                         , 'compNameSearch'
                                                         )
                                         , new MenuNode ( 'menu.phrase.compInSpecifications'
                                                         , []
                                                         , 'compInSpecifications'
                                                         )
                                         , new MenuNode ( 'menu.phrase.compOnStocks' )
                                         , new MenuNode ( 'menu.phrase.compInOrder' )
                                         , new MenuNode ( 'menu.phrase.compInMerges' )
                                         ]
                                       , 'foundComponentList'
                                       )
                       , new MenuNode ( 'menu.phrase.about', [], 'about' )
                       , new MenuNode ( 'menu.phrase.home', [], 'home' )
                       , new MenuNode ( 'logout', [], 'logOut' )
                       ];
