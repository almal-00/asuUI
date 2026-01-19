import { AsuGrpComp } from './asu-grp-comp';
import { AsuPlanMonthSubpart } from './asu-plan-month-subpart';
import { AsuStockTypeStock }  from './asu-stock-type-stock'

export class AsuStock {
    
    constructor ( public id          : number
                , public code        : string
                , public fcode       : string
                , public name        : string
                , public nameHTML    : string
                , public codeAndName : string
                , public stockTypeStockList   : AsuStockTypeStock[]
                , public groupCompList        : AsuGrpComp[]
                , public planMonthSubpartList : AsuPlanMonthSubpart[]
                ) {}
}
