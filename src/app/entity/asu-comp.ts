import { AsuGrpComp }   from "./asu-grp-comp";
import { AsuCompName }  from "./asu-comp-name";

export class AsuComp {

    constructor ( public  id            : number
                , public  group         : AsuGrpComp
                , public  compNames     : AsuCompName[]
                ) {}
    
}
