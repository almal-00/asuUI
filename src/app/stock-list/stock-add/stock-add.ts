import { ChangeDetectionStrategy, Component, DestroyRef, inject, output } from '@angular/core'
import { MatDialog, MatDialogConfig, MatDialogRef } from '@angular/material/dialog'
import { MessagePipe } from '../../pipe/message-pipe'
import { AsyncPipe } from '@angular/common'
import { StockAddPopup } from '../stock-add-popup/stock-add-popup'
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'

@Component({
  selector: 'asu-stock-add',
  imports: [MessagePipe, AsyncPipe],
  templateUrl: './stock-add.html',
  styleUrl: './stock-add.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StockAdd {

  private destroyRef = inject(DestroyRef)
  dialog = inject(MatDialog)
  addStockEvent = output<boolean>()
  wassAdded = false

  openPopup(): void {

    //console.log ( "StockAdd.openPopup: addStockEvent = " + this.addStockEvent )

    const dialogConfig = new MatDialogConfig()

    // Add custom CSS class(es) to the main dialog panel
    dialogConfig.panelClass = 'stockAdd-dialog-container'

    // Add custom CSS class(es) to the backdrop
    dialogConfig.backdropClass = 'stockAdd-backdrop'

    // Set specific dimensions (optional)
    dialogConfig.width = '600px'
    dialogConfig.height = '400px'
    dialogConfig.data = { "name" : "alex"}

    const dialogRef: MatDialogRef<StockAddPopup> = this.dialog.open(StockAddPopup, dialogConfig)
    dialogRef.afterClosed()
    .pipe (takeUntilDestroyed(this.destroyRef))
    .subscribe ( result => {
      // console.log ( "StockAdd.openPopup afterClosed event: result = " + result )
      this.addStockEvent.emit ( result )
      this.wassAdded = true
    })
    dialogRef.backdropClick()
    .pipe (takeUntilDestroyed(this.destroyRef))
    .subscribe ( () => {
      this.addStockEvent.emit ( true )
    })
  }
}
