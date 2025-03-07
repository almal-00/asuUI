import { BehaviorSubject } from "rxjs";

export class MenuNodeType {
   
    constructor ( public  id    : number
                , public  code  : number
                , public  name  : string
                ) {
    
    }
}
export class MenuNode {

    childMenuNodeList: BehaviorSubject<MenuNode[]>

    constructor ( public id                 : number
                , public item               : string
                , public menuNodeType       : MenuNodeType
                , public parentMenuNodeID   : number
                , public ord                : number
                , public route              : string
                , public fnames             : string
                , childMenuNodeList?                 : MenuNode[]
                )  {
      this.childMenuNodeList = new BehaviorSubject ( childMenuNodeList === undefined ? [] : childMenuNodeList )
    }
}

export const menuASU = [ new MenuNode ( 0, 'menu.phrase.projectList' , new MenuNodeType(1,1,''), 0, 0, 'projectModuleList', '', [] )
                       , new MenuNode ( 0, 'menu.phrase.okeiList'    , new MenuNodeType(1,1,''), 0, 0, 'okeiList',          '', [] )
                       , new MenuNode ( 0, 'menu.phrase.stockList'   , new MenuNodeType(1,1,''), 0, 0, 'stockList',         '', [] )
                       , new MenuNode ( 0, 'menu.phrase.prodSiteList', new MenuNodeType(1,1,''), 0, 0, 'prodSiteList',      '', [] )
                       , new MenuNode ( 0
                                       , 'menu.phrase.compsList'
                                       , new MenuNodeType(1,1,'')
                                       , 0
                                       , 0
                                       , 'foundComponentList'
                                       , ''
                                       , [ new MenuNode ( 0
                                                         , 'menu.phrase.compSearch'
                                                         , new MenuNodeType(1,1,'')
                                                         , 0
                                                         , 0
                                                         , 'compNameSearch'
                                                         , ''
                                                         , [ new MenuNode ( 0
                                                                           , ''
                                                                           , new MenuNodeType(1,1,'')
                                                                           , 0
                                                                           , 0
                                                                           , 'compNameSearchForm'
                                                                           , ''
                                                                           , []
                                                                           )
                                                           ]
                                                         )
                                         , new MenuNode ( 0
                                                         , 'menu.phrase.compInSpecifications'
                                                         , new MenuNodeType(1,1,'')
                                                         , 0
                                                         , 0
                                                         , 'compInSpecifications'
                                                         , ''
                                                         , []
                                                         )
                                         , new MenuNode ( 0, 'menu.phrase.compOnStocks', new MenuNodeType(1,1,''), 0, 0, '', '' )
                                         , new MenuNode ( 0, 'menu.phrase.compInOrder' , new MenuNodeType(1,1,''), 0, 0, '', '' )
                                         , new MenuNode ( 0, 'menu.phrase.compInMerges', new MenuNodeType(1,1,''), 0, 0, '', '' )
                                         ]
                                       )
                       , new MenuNode ( 0, 'menu.phrase.about', new MenuNodeType(1,1,''), 0, 0, 'about',  '', [] )
                       , new MenuNode ( 0, 'menu.phrase.home' , new MenuNodeType(1,1,''), 0, 0, 'home',   '', [] )
                       , new MenuNode ( 0, 'logout'           , new MenuNodeType(1,1,''), 0, 0, 'logOut', '', [] )
                       ];
