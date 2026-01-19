import { AsuProdSite } from "./asu-prod-site";
import { AsuStockType }  from "./asu-stock-type"

export class AsuStockTypeStock {

    constructor (
        public id: number,
        public asuStockType: AsuStockType,
        public tcr: number,
        public userCrID: number,
        public tlm: number,
        public userLmID: number,
        public  asuProdSiteForBuferStock : AsuProdSite
    ) { }
}