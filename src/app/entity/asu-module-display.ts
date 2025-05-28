import { AsuModule }      from "./asu-module"

export class AsuModuleDisplay {

    constructor ( public  id                : number
                , public  selected          : boolean
                , public  quan              : string
                , public  prefix            : string
                , public  baseECO           : string
                , public  nameASU           : string
                , public  nameCD            : string
                , public  versionECO        : string
                , public  nameECO           : string
                , public  plant             : string
                , public  classGroup        : string
                , public  component         : string
                , public  designationECO    : string
                , public  designationCD     : string
                , public  designationTP     : string
                , public  jtc               : string
                , public  packOblig         : boolean
                , public  packingList       : string []
                , public  inBatch           : boolean
                , public  inLot             : boolean
                , public  annulPerm         : boolean
                , public  skzi              : boolean
                ) {}
    
}
