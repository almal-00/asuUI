import { signal, Signal } from "@angular/core"

export class MenuNodeType {
   
    constructor ( public  id    : number
                , public  code  : number
                , public  name  : string
                ) {
    }
}

export class MenuNode {

    childs: Signal<MenuNode[]>

    constructor ( public id                 : number
                , public item               : string
                , public menuNodeType       : MenuNodeType
                , public parentMenuNodeID   : number
                , public ord                : number
                , public route              : string
                , public fnames             : string
                , public childMenuNodeList  : MenuNode[]
                )  {
                    
        this.childs = signal<MenuNode[]>( childMenuNodeList )
        //console.log ( "id = " + id + "; childs.value.length = " + this.childs.value.length );
    }
}

