import { BehaviorSubject } from "rxjs";

export class MenuNodeType {
   
    constructor ( public  id    : number
                , public  code  : number
                , public  name  : string
                ) {
    
    }
}
export class MenuNode {

    children: BehaviorSubject<MenuNode[]>

    constructor ( public id                 : number
                , public item               : string
                , public menuNodeType       : MenuNodeType
                , public parentMenuNodeID   : number
                , public ord                : number
                , public route              : string
                , children?                 : MenuNode[]
                , public type?              : string
                )  {
      this.children = new BehaviorSubject ( children === undefined ? [] : children )
    }
}

export const menuASU = [ new MenuNode ( 0, 'menu.phrase.projectList' , new MenuNodeType(1,1,''), 0, 0, 'projectModuleList', [], 'projectModuleList' )
                       , new MenuNode ( 0, 'menu.phrase.okeiList'    , new MenuNodeType(1,1,''), 0, 0, 'okeiList',          [], 'okeiList' )
                       , new MenuNode ( 0, 'menu.phrase.stockList'   , new MenuNodeType(1,1,''), 0, 0, 'stockList',         [], 'stockList' )
                       , new MenuNode ( 0, 'menu.phrase.prodSiteList', new MenuNodeType(1,1,''), 0, 0, 'prodSiteList',      [], 'prodSiteList' )
                       , new MenuNode ( 0
                                       , 'menu.phrase.compsList'
                                       , new MenuNodeType(1,1,'')
                                       , 0
                                       , 0
                                       , 'foundComponentList'
                                       , [ new MenuNode ( 0
                                                         , 'menu.phrase.compSearch'
                                                         , new MenuNodeType(1,1,'')
                                                         , 0
                                                         , 0
                                                         , 'compNameSearch'
                                                         , [ new MenuNode ( 0
                                                                           , ''
                                                                           , new MenuNodeType(1,1,'')
                                                                           , 0
                                                                           , 0
                                                                           , 'compNameSearchForm'
                                                                           , []
                                                                           , 'compNameSearchForm'
                                                                           )
                                                           ]
                                                         , 'compNameSearch'
                                                         )
                                         , new MenuNode ( 0
                                                         , 'menu.phrase.compInSpecifications'
                                                         , new MenuNodeType(1,1,'')
                                                         , 0
                                                         , 0
                                                         , 'compInSpecifications'
                                                         , []
                                                         , 'compInSpecifications'
                                                         )
                                         , new MenuNode ( 0, 'menu.phrase.compOnStocks', new MenuNodeType(1,1,''), 0, 0, '' )
                                         , new MenuNode ( 0, 'menu.phrase.compInOrder' , new MenuNodeType(1,1,''), 0, 0, '' )
                                         , new MenuNode ( 0, 'menu.phrase.compInMerges', new MenuNodeType(1,1,''), 0, 0, '' )
                                         ]
                                       , 'foundComponentList'
                                       )
                       , new MenuNode ( 0, 'menu.phrase.about', new MenuNodeType(1,1,''), 0, 0, 'about',  [], 'about'  )
                       , new MenuNode ( 0, 'menu.phrase.home' , new MenuNodeType(1,1,''), 0, 0, 'home',   [], 'home'   )
                       , new MenuNode ( 0, 'logout'           , new MenuNodeType(1,1,''), 0, 0, 'logOut', [], 'logOut' )
                       ];
