import { Component, DestroyRef, inject, Inject, signal } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogActions, MatDialogClose, MatDialogContent, MatDialogRef, MatDialogTitle } from '@angular/material/dialog';
import { DragDropModule } from '@angular/cdk/drag-drop'
import { StockService } from '../../service/stock-service';
import { MessagePipe } from '../../pipe/message-pipe';
import { AsyncPipe } from '@angular/common';
import { Observable } from 'rxjs';
import { AsuStock } from '../../entity/asu-stock';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ResultError } from '../../entity/result-error';

@Component({
  selector: 'asu-stock-del-popup',
  imports: [MessagePipe,AsyncPipe,MatDialogActions, MatDialogTitle, MatDialogContent, DragDropModule],
  templateUrl: './stock-del-popup.html',
  styleUrl: './stock-del-popup.css',
})
export class StockDelPopup {

  stockService = inject ( StockService )
  destroyRef = inject ( DestroyRef )
  stockID = 0
  asuStock : Observable<AsuStock>
  deleteCheckResult = signal ( new ResultError ("", []) )

  constructor (  public dialogRef: MatDialogRef<StockDelPopup>
              ,  @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    console.log ( "StockDelPopup.constructor: data = " + JSON.stringify(data) )
    this.stockID = data.stockID
    this.asuStock = this.stockService.read ( this.stockID )
  }

  cancelClick(): void {
    this.dialogRef.close();
  }

  deleteClick(): void {
    this.deleteCheckResult.set ( new ResultError ("", []) )
    this.stockService.delete ( this.stockID )
    .pipe ( takeUntilDestroyed ( this.destroyRef) )
    .subscribe ( result =>  {
      if  ( typeof result === 'number' )  {
        this.dialogRef.close(true)
      }
      else if ( result.every( (item : any) => typeof item === 'string') )  {
          this.deleteCheckResult.set ( result[0] )
      }
      else {
        this.deleteCheckResult.set ( result[0] ) 
      }
    })

  }

}
