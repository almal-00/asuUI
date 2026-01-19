import { ChangeDetectionStrategy, Component, DestroyRef, inject, Injectable, OnInit } from '@angular/core';
import { AggregateService } from '../../../service/aggregate-service';
import { AsyncPipe } from '@angular/common';
import { MessagePipe } from '../../../pipe/message-pipe';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatDialog, MatDialogConfig, MatDialogRef } from '@angular/material/dialog';
import {MatMenuModule,MatMenuTrigger}   from '@angular/material/menu'

import { CompNameSearchMessage } from './comp-name-search-message/comp-name-search-message';
import { CompNameResultSearchMessage } from './comp-name-result-search-message/comp-name-result-search-message';
import { toObservable } from '@angular/core/rxjs-interop';
import { Subscription } from 'rxjs';
import { AsuCompNameDisplay } from '../../../entity/asu-comp-name-display';
import { Auth } from '../../../auth/auth';
import { SavedListService } from '../../../service/saved-list-service';

@Injectable({
  providedIn: 'root'
})

@Component({
  selector: 'asu-components-found-prod',
  imports: [AsyncPipe,MessagePipe, ReactiveFormsModule, MatMenuModule],
  templateUrl: './components-found-prod.html',
  styleUrl: './components-found-prod.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ComponentsFoundProd implements OnInit {

  private auth = inject ( Auth )
  private aggregateService = inject ( AggregateService )
  private savedListService = inject ( SavedListService )
  private formBuilder = inject ( FormBuilder )
  private destroyRef = inject(DestroyRef)
  private dialog = inject(MatDialog)


  foundCompNamesDataSignal = this.aggregateService.foundCompNamesDataSignal
  foundCompNamesSizeDataSignal = this.aggregateService.foundCompNamesSizeDataSignal
  foundCompNames$ = toObservable ( this.foundCompNamesDataSignal )

  compNameFoundForm : FormGroup = this.formBuilder.group ( { sq: this.formBuilder.group({}) } )

  savedListDataSignal = this.savedListService.savedListCompNameDataSignal

  private dialogRefCompNameSearchMessage? : MatDialogRef<CompNameSearchMessage>
  private dialogRefCompNameResultSearchMessage? : MatDialogRef<CompNameResultSearchMessage>

  subscriptions: Subscription []=[]
  
  ngOnInit(): void {
    this.aggregateService.reload ( parseInt(this.auth.getUserID()) )
    this.savedListService.reload ( parseInt(this.auth.getUserID()) )
    
    this.subscriptions.push ( this.foundCompNames$
      .subscribe ( ( asuCompNameDisplayList : AsuCompNameDisplay [] ) => {
      // console.log ( "ComponentsFoundProd.ngOnInit: asuCompNameDisplayList = " + asuCompNameDisplayList )
      this.compNameFoundForm = this.formBuilder.group ( { sq : this.formBuilder.group ( { selected: this.formBuilder.array(asuCompNameDisplayList.map(a => a.selected == null ? false : a.selected))
                                                                                        , quan    : this.formBuilder.array(asuCompNameDisplayList.map(a => a.quan == null ? "" : a.quan))
                                                                                        }
                                                                                      )
                                                        }
                                                      )
      //  console.log ( "ComponentsFoundProd.ngOnInit: compNameFoundForm.value.selected = " + JSON.stringify(this.compNameFoundForm.value.selected)
      //              + "; compNameFoundForm.value.quan = " + JSON.stringify(this.compNameFoundForm.value.quan)
      //              )
      })
    )

  }

  ngOnDestroy() : void {
    this.subscriptions.forEach(subscription => subscription.unsubscribe())
  }

  openPopupSearchMessage ( data : any ) : void {

    const dialogConfig = new MatDialogConfig()

    // Add custom CSS class(es) to the main dialog panel
    dialogConfig.panelClass = 'compNameSearchMessage-dialog-container'

    // Add custom CSS class(es) to the backdrop
    dialogConfig.backdropClass = 'compNameSearchMessage-backdrop'

    // Set specific dimensions (optional)
    dialogConfig.width = '320px'
    dialogConfig.height = '120px'
    dialogConfig.data = data

    dialogConfig.disableClose = true

    if  ( this.dialogRefCompNameSearchMessage != null )  this.dialogRefCompNameSearchMessage.close()
    this.dialogRefCompNameSearchMessage = this.dialog.open ( CompNameSearchMessage, dialogConfig )

    console.log ( "ComponentsFoundProd.openPopupSearchMessage: foundCompNamesSizeDataSignal = " + this.foundCompNamesSizeDataSignal() )
     
  }

  closePopupSearchMessage () : void {
    // console.log ( "ComponentsFoundProd.closePopupSearchMessage: dialogRefCompNameSearchMessage = " + this.dialogRefCompNameSearchMessage )
    if ( this.dialogRefCompNameSearchMessage != null )  this.dialogRefCompNameSearchMessage.close()
    this.dialogRefCompNameSearchMessage = undefined
    console.log ( "ComponentsFoundProd.closePopupSearchMessage: foundCompNamesSizeDataSignal = " + this.foundCompNamesSizeDataSignal() )
  }

  openPopupResultSearchMessage ( data : any ) : void {

    const dialogConfig = new MatDialogConfig()

    // Add custom CSS class(es) to the main dialog panel
    dialogConfig.panelClass = 'compNameResultSearchMessage-dialog-container'

    // Add custom CSS class(es) to the backdrop
    dialogConfig.backdropClass = 'compNameResultSearchMessage-backdrop'

    // Set specific dimensions (optional)
    dialogConfig.width = '1020px'
    dialogConfig.height = '120px'
    dialogConfig.data = data

    if  ( this.dialogRefCompNameResultSearchMessage != null )  this.dialogRefCompNameResultSearchMessage.close()
    this.dialogRefCompNameResultSearchMessage = this.dialog.open ( CompNameResultSearchMessage, dialogConfig )
     
  }

  closePopupResultSearchMessage () : void {
    // console.log ( "ComponentsFoundProd.closePopupResultSearchMessage: dialogRefCompNameResultSearchMessage = " + this.dialogRefCompNameResultSearchMessage )
    if ( this.dialogRefCompNameResultSearchMessage != null )  this.dialogRefCompNameResultSearchMessage.close()
    this.dialogRefCompNameResultSearchMessage = undefined
  }
  

  clearAll () : void {

    this.aggregateService.foundCompNameClearNotSelected ( parseInt(this.auth.getUserID()),[] )
    .subscribe ( res => {
        this.aggregateService.reload(parseInt(this.auth.getUserID()))        
    })

  }

  clearSelected () : void {
    let compNameIDList = []
    for ( let i = 0; i < this.foundCompNamesDataSignal().length; i++ )  {
      if  ( this.compNameFoundForm.value.sq.selected[i] === true )  compNameIDList.push ( this.foundCompNamesDataSignal()[i].asuCompNameID )
    }
    
    this.aggregateService.foundCompNameClearSelected ( parseInt(this.auth.getUserID()),compNameIDList )
    .subscribe ( res => {
        this.aggregateService.reload(parseInt(this.auth.getUserID()))        
    })
  }

  clearNotSelected () : void {
    let compNameIDList = []
    for ( let i = 0; i < this.foundCompNamesDataSignal().length; i++ )  {
      if  ( this.compNameFoundForm.value.sq.selected[i] === true )  compNameIDList.push ( this.foundCompNamesDataSignal()[i].asuCompNameID )
    }
    
    this.aggregateService.foundCompNameClearNotSelected ( parseInt(this.auth.getUserID()),compNameIDList )
    .subscribe ( res => {
        this.aggregateService.reload(parseInt(this.auth.getUserID()))        
    })
  }

  loadSavedList ( savedListID : number )  {
    alert ( savedListID)
  }

}
