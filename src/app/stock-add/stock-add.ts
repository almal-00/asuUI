import { ChangeDetectionStrategy, Component, inject } from '@angular/core'
import { MatDialog, MatDialogConfig } from '@angular/material/dialog'
import { MessagePipe } from '../pipe/message-pipe'
import { AsyncPipe } from '@angular/common'
import { StockAddPopup } from '../stock-add-popup/stock-add-popup'

@Component({
  selector: 'asu-stock-add',
  imports: [MessagePipe, AsyncPipe],
  templateUrl: './stock-add.html',
  styleUrl: './stock-add.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StockAdd {

  dialog = inject(MatDialog)

  openPopup(): void {

    const dialogConfig = new MatDialogConfig()

    // Add custom CSS class(es) to the main dialog panel
    dialogConfig.panelClass = 'stockAdd-dialog-container'

    // Add custom CSS class(es) to the backdrop
    dialogConfig.backdropClass = 'stockAdd-backdrop'

    // Set specific dimensions (optional)
    dialogConfig.width = '600px'
    dialogConfig.height = '400px'

    this.dialog.open(StockAddPopup, dialogConfig)
  }
}
