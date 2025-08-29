import { AsuStock }      from "./asu-stock"

export class AsuCompNameSearchCondition {

    constructor (
                  public compNameIDList         : number[]
                , public type                   : string
                , public value                  : string
                , public name                   : string
                , public considerLetterSize     : boolean
                , public pos                    : string
                , public grpCompIDList          : number[]
                , public plantIDList            : number[]
                , public main                   : boolean
                , public dependence             : boolean
                , public hand                   : boolean
                , public zip                    : boolean
                , public rawMat                 : boolean
                , public account                : boolean
                , public ecoName                : boolean
                , public findInFound            : boolean
                , public eol                    : boolean
                , public firstResult            : number = -1
                , public maxResults             : number = 100
                , public deliveryLong           : boolean
                , public deliveryLongValue      : number
                , public minNorm                : boolean
                , public psp                    : boolean
                , public sortType               : string[]
                , public acceptanceClassIDList  : number[]
                ) {}
    
}
