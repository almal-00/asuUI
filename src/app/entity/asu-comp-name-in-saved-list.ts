import { AsuCompName } from "./asu-comp-name";
import { AsuEntityInSavedList } from "./asu-entity-in-saved-list";
import { AsuSavedList } from "./asu-saved-list";

export class AsuCompNameInSavedList extends AsuEntityInSavedList {

    constructor ( public compName   : AsuCompName
                , public savedList  : AsuSavedList
                ) { 
        super ( 0, "", 0, 0, 0, 0, [], [], [] )
    }
}
