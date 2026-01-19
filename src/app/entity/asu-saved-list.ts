export class AsuSavedList {
    
    constructor ( public                  id : number
                , public                name : string
                , public            comments : string
                , public                 tcr : number
                , public                 tlm : number
                , public              userID : number
                , public            entities : number[]
                , public  notShootedEntities : number[]
                , public   userForWhomIDList : number[]
                , public       plantIDListRS : number[]
                , public       stockIDListRS : number[]
                , public             traceRS : boolean
                , public             traceMM : boolean
                ) {}
}
