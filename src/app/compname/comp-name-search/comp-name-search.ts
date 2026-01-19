import { ChangeDetectionStrategy, Component, DestroyRef, inject, OnInit, ɵgetUnknownElementStrictMode } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MessagePipe } from '../../pipe/message-pipe';
import { AsyncPipe } from '@angular/common';
import { PlantService } from '../../service/plant-service';
import { GrpCompService } from '../../service/grp-comp-service';
import { AcceptanceClassService } from '../../service/acceptance-class-service';
import { AsuCompNameSearchCondition } from '../../entity/asu-comp-name-search-condition';
import { AggregateService } from '../../service/aggregate-service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Auth } from '../../auth/auth';
import { Router } from '@angular/router';
import { ComponentsFoundProd } from '../components-found/components-found-prod/components-found-prod';

@Component({
  selector: 'asu-comp-name-search',
  imports: [ReactiveFormsModule,MessagePipe,AsyncPipe],
  templateUrl: './comp-name-search.html',
  styleUrl: './comp-name-search.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CompNameSearch implements OnInit {

  private router = inject(Router)
  private auth = inject ( Auth )
  private plantService = inject ( PlantService )
  private grpCompService = inject ( GrpCompService )
  private acceptanceClassService = inject ( AcceptanceClassService )
  private aggregateService = inject ( AggregateService )
  private destroyRef = inject(DestroyRef)
  private componentsFoundProd = inject ( ComponentsFoundProd )
 
   compNameSearchForm = new FormGroup ( { compNameIDList     : new FormControl<number []>([])
                                        , type               : new FormControl<string>("")
                                        , value              : new FormControl<string>("",Validators.required)
                                        , name               : new FormControl<string>("")
                                        , considerLetterSize : new FormControl<boolean>(false)
                                        , pos                : new FormControl<string>("")
                                        , grpCompIDList      : new FormControl<number[]>([])
                                        , plantIDList        : new FormControl<number[]>([])
                                        , main               : new FormControl<boolean>(false)
                                        , dependence         : new FormControl<boolean>(false)
                                        , hand               : new FormControl<boolean>(false)
                                        , zip                : new FormControl<boolean>(false)
                                        , rawMat             : new FormControl<boolean>(false)
                                        , account            : new FormControl<boolean>(false)
                                        , ecoName            : new FormControl<boolean>(false)
                                        , findInFound        : new FormControl<boolean>(false)
                                        , eol                : new FormControl<boolean>(false)
                                        , firstResult        : new FormControl<number>(-1)
                                        , maxResults         : new FormControl<number>(100)
                                        , deliveryLong       : new FormControl<boolean>(false)
                                        , deliveryLongValue  : new FormControl<number>(0)
                                        , minNorm            : new FormControl<boolean>(false)
                                        , sortType           : new FormControl<string []>([])
                                        , psp                : new FormControl<boolean>(false)
                                        , acceptanceClassIDList : new FormControl<number[]>([])
                                        }
                                      )

    plantList$ = this.plantService.getList()     
    grpCompList$ = this.grpCompService.getList()       
    acceptanceClassList$ = this.acceptanceClassService.getList()

    ngOnInit(): void {
        let userID = this.auth.getUserID()
        //console.log ( "CompNameSearch.ngOnInit: userId = " + userID )
        this.aggregateService.getComponentSearchCondition ( parseInt(userID) )
        .pipe ( takeUntilDestroyed(this.destroyRef) )
        .subscribe ( val => {
          this.compNameSearchForm.patchValue ( val )
        })
    }

    search ( type : string )  {

      const asuCompNameSearchCondition : AsuCompNameSearchCondition  = this.compNameSearchForm.value as AsuCompNameSearchCondition
      asuCompNameSearchCondition.type = type

      // console.log ( "CompNameSearch.search: asuCompNameSearchCondition = " + JSON.stringify(asuCompNameSearchCondition) )

      this.componentsFoundProd.openPopupSearchMessage(null)
      // console.log ( "CompNameSearch.search: foundCompNamesSizeDataSignal before search = " + this.aggregateService.foundCompNamesSizeDataSignal() )
      this.aggregateService.searchCompName ( parseInt(this.auth.getUserID()), asuCompNameSearchCondition )
      .pipe ( takeUntilDestroyed(this.destroyRef) )
      .subscribe ( res => {
        // console.log ( "CompNameSearch.search: res = " + JSON.stringify(res) )
        this.router.navigate ( ['componentsFound']
                           , { onSameUrlNavigation : 'reload'
                             , replaceUrl          : true
                             }
                           )
        this.aggregateService.reload(parseInt(this.auth.getUserID()))
        this.componentsFoundProd.closePopupSearchMessage()
        // console.log ( "CompNameSearch.search: foundCompNamesSizeDataSignal after search = " + this.aggregateService.foundCompNamesSizeDataSignal() )
      })
            
    }
}
