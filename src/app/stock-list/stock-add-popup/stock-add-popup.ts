import { ChangeDetectionStrategy, Component, Inject, inject, signal } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { MessagePipe } from '../../pipe/message-pipe'
import { AsyncPipe } from '@angular/common'
import { StockTypeService } from '../../service/stock-type-service'
import { ProdSiteService } from '../../service/prod-site-service'
import { StockService } from '../../service/stock-service'
import { AsuStock } from '../../entity/asu-stock'
import { concatMap, Subject, takeUntil } from 'rxjs'
import { ResultError } from '../../entity/result-error'
import { AsuStockTypeStock } from '../../entity/asu-stock-type-stock'
import { AsuStockType } from '../../entity/asu-stock-type'
import { Auth } from '../../auth/auth'
import { jwtDecode } from 'jwt-decode'
import { UserService } from '../../service/user-service'
import { AsuProdSite } from '../../entity/asu-prod-site'
import { MAT_DIALOG_DATA, MatDialogActions, MatDialogClose, MatDialogContent, MatDialogRef, MatDialogTitle } from '@angular/material/dialog'
import { DragDropModule } from '@angular/cdk/drag-drop'

@Component({
  selector: 'asu-stock-add-popup',
  imports: [MessagePipe, AsyncPipe, FormsModule,MatDialogActions, MatDialogClose, MatDialogTitle, MatDialogContent, DragDropModule],
  templateUrl: './stock-add-popup.html',
  styleUrl: './stock-add-popup.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StockAddPopup {

  stockTypeService = inject ( StockTypeService )
  prodSiteService = inject ( ProdSiteService )
  stockService = inject ( StockService )
  auth = inject ( Auth )
  userService = inject ( UserService )

  stockTypeListData$ = this.stockTypeService.getList()
  stockTypeListSize = signal ( this.stockTypeListData$ ).length
  prodSiteListData$ = this.prodSiteService.getList()
  asuUser$ = this.userService.loadUser(jwtDecode(this.auth.getToken())["sub"]!.split(/[:]+/)[2])

  private componentIsDestroyed$ = new Subject<boolean>()

  num : string = ""
  name : string = ""
  stockTypeIDList : number[] = []
  prodSiteID : number = 1

  private timeoutId?: number
  
  createCheckResult = signal ( new ResultError ("", []) )
  createResult = signal ( new ResultError ("", []) )
  createResultColor = signal ( "green" )
  displayShow = signal ( this.stockTypeIDList.some(id => id == 1) ? "" : "none" )

  canadd : boolean = this.num.trim().length > 0
                  && this.name.trim().length > 0
                  && this.createCheckResult().getMessage().length == 0
  wasAdded = false

  constructor ( public dialogRef: MatDialogRef<StockAddPopup>
              , @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    console.log ( "StockAddPopup.constructor: data = " + JSON.stringify(data) )
  }

  changeValue(): void {
    console.log ( "changeValue: timeoutId = " + this.timeoutId )
    this.createCheckResult.set ( new ResultError ("", []) )
    this.createResult.set ( new ResultError ("", []) )
    if  ( this.timeoutId ) {
      clearTimeout ( this.timeoutId )
      this.timeoutId = undefined
    }

    this.canadd = this.num.trim().length > 0
               && this.name.trim().length > 0
               && this.createCheckResult().getMessage().length == 0
    this.timeoutId = setTimeout ( () => this.checkValue(), 3000)   
    
    this.displayShow.set ( this.stockTypeIDList.some(id => id == 1) ? "" : "none" )

  }

  checkValue () : void {

    let asuStock = new AsuStock ( 0, this.num, "", this.name, "","", [], [], [] )

    this.stockService.createCheck(asuStock).pipe (
      takeUntil(this.componentIsDestroyed$)
    ).subscribe ( ( err : any ) => {
      if ( err == "ok" )  {
        this.canadd = true
        console.log ( "checkValue: err = " + err )
      }
      else {
        this.createCheckResult.set ( new ResultError ( err[0].message,err[0].argList ) )
        console.log ( "checkValue: err = " + this.createCheckResult().getMessage() + "; " + this.createCheckResult().getArgList() )
        this.canadd = false
      }
    })
    clearTimeout ( this.timeoutId )
    this.timeoutId = undefined
    
  }

  stockCreate ( createStockForm : any ) : void {
    if  ( this.timeoutId ) {
      clearTimeout ( this.timeoutId )
      this.timeoutId = undefined
    }

    
    console.log ( "stockAdd: createStockForm: number = " + createStockForm.num
           + "; name = " + createStockForm.name
           + "; stockTypeIDList = " + this.stockTypeIDList
           + "; prodSiteID = " + this.prodSiteID
           + "; token = " + jwtDecode(this.auth.getToken())["sub"]!.split(/[:]+/)[2]
          )
          
    this.asuUser$
    .pipe(
      concatMap(asuUser => {
        let asuStock = new AsuStock ( 0
                                    , createStockForm.num
                                    , ""
                                    , createStockForm.name
                                    , ""
                                    , ""
                                    , this.stockTypeIDList.map ( id => new AsuStockTypeStock ( 0
                                                                                            , new AsuStockType(id,0,"")
                                                                                            , Date.now()
                                                                                            , asuUser.id
                                                                                            , Date.now()
                                                                                            , asuUser.id
                                                                                            , new AsuProdSite ( this.prodSiteID, "","","","","")
                                                                                            )
                                                              )
                                    , []
                                    , []
                                    )
        return this.stockService.create(asuStock)                            
      }),
      takeUntil(this.componentIsDestroyed$)
    ).subscribe ( ( obj : any ) => {
      // console.log ( "StockAddPopUp.stockCreate: obj = " + JSON.stringify(obj[0]) )
      if ( obj[0] instanceof AsuStock )  {
        this.createResult.set ( new ResultError ( "menu.phrase.addSklad.OK", [] ) )
        this.createResultColor.set ( "green" )
        this.canadd = false
        this.wasAdded = true
      }
      else {
        this.createResult.set ( new ResultError ( obj[0].message,obj[0].argList ) )
        this.createResultColor.set ( "red" )
        //console.log ( "checkValue: err = " + this.createCheckResult().getMessage() + "; " + this.createCheckResult().getArgList() )
        this.canadd = true
      }
    })

    clearTimeout ( this.timeoutId )
    this.timeoutId = undefined
  }


  ngOnDestroy() {
    this.componentIsDestroyed$.next(true);
    this.componentIsDestroyed$.complete();
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
    }
  }

}
