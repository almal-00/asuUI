import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { StockService } from '../service/stock-service';
import { MessagePipe } from '../pipe/message-pipe';
import { AsyncPipe } from '@angular/common';
import { StockAdd } from '../stock-add/stock-add';

@Component({
  selector: 'asu-stock-list',
  imports: [MessagePipe,AsyncPipe, StockAdd],
  templateUrl: './stock-list.html',
  styleUrl: './stock-list.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StockList {

  stockListService = inject ( StockService )
  stockListData$ = this.stockListService.getList()
  hasRightToaddStock = true
}
