import { AsuStock }      from "./asu-stock"

export class AsuCompNameDisplay {

    constructor (
                  public  className     : string
                , public  asuGroupName  : string
                , public  asuCompNameID : number
                , public  index         : number
                , public  selected      : boolean
                , public  quan          : string
                , public  asuAnalog     : string
                , public  asuName       : string
                , public  ecoName       : string
                , public  compID        : number
                , public  asuPos        : string
                , public  groupID       : number
                , public  groupCode     : string
                , public  groupName     : string
    
                , public  parentCompID      : number
                , public  parentPos         : string
                , public  parentGroupID     : number
                , public  parentGroupCode   : string
                , public  parentGroupName   : string
        
                , public  compChilds    : number[]
    
                , public  postIDList    : number[]
                , public  nReq          : number
                , public  nExist        : number
    
                , public  hand          : boolean
                , public  zip           : boolean
                , public  account       : boolean
                , public  eol           : boolean
                , public  main          : boolean /* для Гришина */
                , public  rawMat        : boolean
                , public  minNorm       : number
                , public  delLong       : number /* срок (на самом деле длительность) поставки в неделях */
                , public  expiDays      : number /* срок годности в днях */
                , public  subModuleID   : number
                , public  subModuleCode1: string
                , public  subModuleCode2: string
                , public  subModuleName : string
                , public  possibleAsuStockList  : AsuStock[]
                , public  plantIncomeList       : string  /* список названий предприятий, на которые есть приходы компонента */
                , public  notAcceptableOnPlant  : number
                , public  notAcceptableWaste    : number
                , public  nfreeOnPlant          : number
    
                , public  acceptanceClassID     : number
                , public  acceptanceClassName   : string
                , public  acceptanceClassComments   : string
                
                , public purchasedID        : number
                , public rootPurchasedID    : number
                , public selfMade           : boolean
                , public selfMadeListSize   : number
                
                ) {}
    
}
