import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { MessagePipe } from '../pipe/message-pipe'
import { AsyncPipe, JsonPipe } from '@angular/common'
import { StockTypeService } from '../service/stock-type-service'
import { ProdSiteService } from '../service/prod-site-service'

@Component({
  selector: 'asu-stock-add-popup',
  imports: [MessagePipe, AsyncPipe, FormsModule, JsonPipe],
  templateUrl: './stock-add-popup.html',
  styleUrl: './stock-add-popup.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StockAddPopup {

  stockTypeService = inject ( StockTypeService )
  prodSiteService = inject ( ProdSiteService )
  stockTypeListData$ = this.stockTypeService.getList()
  stockTypeListSize = signal ( this.stockTypeListData$ ).length
  prodSiteListData$ = this.prodSiteService.getList()

  num : string = ""
  numSig = signal ( this.num )
  numMessage = computed ( () => "num = " + this.numSig() )
  name : string = ""
  stockTypeIDList : number[] = []
  prodSiteID : number = 1
  
  disabled : boolean = this.num.trim().length == 0
  //                   || this.name.trim().length == 0

  changeValue(): void {
    this.disabled = this.num.trim().length == 0
  }

  stockAdd ( createStockForm : any ) {
    alert ( "stockAdd: createStockForm: number = " + this.num
           + "; name = " + this.name
           + "; stockTypeIDList = " + this.stockTypeIDList
           + "; prodSiteID = " + this.prodSiteID
          )
  }

  
}
