import { AsuStock }      from "./asu-stock"

export class AsuCompNameSearchCondition {

    constructor (
                  public compNameIDList         : number[] | undefined | null
                , public type                   : string | undefined | null
                , public value                  : string | undefined | null
                , public name                   : string | undefined | null
                , public considerLetterSize     : boolean | undefined | null
                , public pos                    : string | undefined | null
                , public grpCompIDList          : number[] | undefined | null
                , public plantIDList            : number[] | undefined | null
                , public main                   : boolean | undefined | null
                , public dependence             : boolean | undefined | null
                , public hand                   : boolean | undefined | null
                , public zip                    : boolean | undefined | null
                , public rawMat                 : boolean | undefined | null
                , public account                : boolean | undefined | null
                , public ecoName                : boolean | undefined | null
                , public findInFound            : boolean | undefined | null
                , public eol                    : boolean | undefined | null
                , public firstResult            : number | undefined | null
                , public maxResults             : number | undefined | null
                , public deliveryLong           : boolean | undefined | null
                , public deliveryLongValue      : number | undefined | null
                , public minNorm                : boolean | undefined | null
                , public psp                    : boolean | undefined | null
                , public sortType               : string[] | undefined | null
                , public acceptanceClassIDList  : number[] | undefined | null
                ) {}
    
}
