import { ChangeDetectionStrategy, Component, DestroyRef, inject, output, signal } from '@angular/core';
import { StockService } from '../service/stock-service';
import { MessagePipe } from '../pipe/message-pipe';
import { AsyncPipe } from '@angular/common';
import { StockAdd } from './stock-add/stock-add';
import { MatDialog, MatDialogConfig, MatDialogRef } from '@angular/material/dialog';
import { StockDelPopup } from './stock-del-popup/stock-del-popup';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { BehaviorSubject, switchMap } from 'rxjs';

@Component({
  selector: 'asu-stock-list',
  imports: [MessagePipe,AsyncPipe, StockAdd],
  templateUrl: './stock-list.html',
  styleUrl: './stock-list.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StockList {

  stockListService = inject ( StockService )
  private destroyRef = inject(DestroyRef)
  dialog = inject(MatDialog)

  private reloadTrigger = new BehaviorSubject<void>(undefined)
  private stockListData$ = this.reloadTrigger.pipe(
    switchMap(() => this.stockListService.getList())
  )
  stockListDataSignal = toSignal(this.stockListData$, { initialValue: [] })
  
  hasRightToAddStock = true
  hasRightToDeleteStock = true





  // метод вызывается ПОСЛЕ успешного добавления склада из компонента StockAdd после закрытия всплывающего окна
  addStock ( id : boolean ) : void {
    if ( id )  {
      this.reload()
    }
  }

  deleteStock ( stockID : number )  : void  {
    
    //console.log ( "StockAdd.openPopup: addStockEvent = " + this.addStockEvent )

    const dialogConfig = new MatDialogConfig()

    // Add custom CSS class(es) to the main dialog panel
    dialogConfig.panelClass = 'stockDel-dialog-container'

    // Add custom CSS class(es) to the backdrop
    dialogConfig.backdropClass = 'stockDel-backdrop'

    // Set specific dimensions (optional)
    dialogConfig.width = '600px'
    dialogConfig.height = '300px'
    dialogConfig.data = { "stockID" : stockID }

    const dialogRef: MatDialogRef<StockDelPopup> = this.dialog.open(StockDelPopup, dialogConfig)
    dialogRef.afterClosed()
    .pipe ( takeUntilDestroyed(this.destroyRef) )
    .subscribe ( result => {
      // console.log ( "StockDel.openPopup afterClosed event: result = " + result )
      if  ( result )  {
        this.reload()
      }
    })

  }

  reload() {
    this.reloadTrigger.next();
  }

}
