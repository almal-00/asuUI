import { Component, inject, OnInit }    from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { jwtDecode, JwtPayload }        from "jwt-decode"
import { Router }                       from '@angular/router';

import { MessageService }   from "../services/message.service"
import { PlantService }     from "../services/plant.service"
import { GrpCompService }   from "../services/grp-comp.service"
import { Result }           from "../entity/result"
import { ResultError }      from "../entity/result-error"
import { AsuPlant }         from "../entity/asu-plant"
import { AsuGrpComp }       from "../entity/asu-grp-comp"
import { AuthService }                  from "../services/auth.service"
import { AggregateService }             from "../services/aggregate.service"
import { UserService }                  from "../services/user.service"
import { AsuUser }                      from "../entity/asu-user"
import { AsuAcceptanceClass }           from "../entity/asu-acceptance-class"
import { AsuCompNameSearchCondition }   from '../entity/asu-comp-name-search-condition';
import { AcceptanceClassService }       from '../services/acceptance-class.service';

import { ComponentsFoundProdComponent } from '../components-found/components-found-prod/components-found-prod.component';
@Component ( { selector     : 'app-comp-name-search'
              , standalone  : true
              , imports     : [ ReactiveFormsModule, ComponentsFoundProdComponent ]
              , templateUrl : './comp-name-search.component.html'
              , styleUrl    : './comp-name-search.component.css'
})
export class CompNameSearchComponent implements OnInit {
    
    router                  : Router = inject(Router);
    messageService          : MessageService = inject ( MessageService )
    plantService            : PlantService = inject ( PlantService )
    grpCompService          : GrpCompService = inject ( GrpCompService )
    authService             : AuthService = inject ( AuthService )
    aggregateService        : AggregateService = inject ( AggregateService )
    userService             : UserService = inject ( UserService )
    acceptanceClassService  : AcceptanceClassService = inject ( AcceptanceClassService )
    componentsFoundProdComponent  : ComponentsFoundProdComponent = inject ( ComponentsFoundProdComponent )
    
    plantList               : AsuPlant[] = []
    grpCompList             : AsuGrpComp[] = []
    acceptanceClassList     : AsuAcceptanceClass[] = []
    acceptanceClassListSize : number = 0
    user                    : AsuUser = new AsuUser ( 0, '', '', false, '', '', '', '', 0, '' )
    
    compNameSearchForm : FormGroup = new FormGroup ( { compNameIDList     : new FormControl(null)
                                                     , type               : new FormControl(null)
                                                     , value              : new FormControl(null,Validators.required)
                                                     , name               : new FormControl(null)
                                                     , considerLetterSize : new FormControl(null)
                                                     , pos                : new FormControl(null)
                                                     , grpCompIDList      : new FormControl(null)
                                                     , plantIDList        : new FormControl(null)
                                                     , main               : new FormControl(null)
                                                     , dependence         : new FormControl(null)
                                                     , hand               : new FormControl(null)
                                                     , zip                : new FormControl(null)
                                                     , rawMat             : new FormControl(null)
                                                     , account            : new FormControl(null)
                                                     , ecoName            : new FormControl(null)
                                                     , findInFound        : new FormControl(null)
                                                     , eol                : new FormControl(null)
                                                     , firstResult        : new FormControl(null)
                                                     , maxResults         : new FormControl(null)
                                                     , deliveryLong       : new FormControl(null)
                                                     , deliveryLongValue  : new FormControl(null)
                                                     , minNorm            : new FormControl(null)
                                                     , sortType           : new FormControl(null)
                                                     , psp                : new FormControl(null)
                                                     , acceptanceClassIDList : new FormControl(null)
                                                     }
                                                   );
    
    ngOnInit(): void {
        
        this.plantService
            .getList<Result>()
            .subscribe ( res => {
                                if  ( res.errorList.length == 0 )  {
                                    this.plantList = res.objectList
                                    this.initForm()
                                }
                                else  {
                                     console.log ( res.errorList.map(function(o: any) {
                                         return new ResultError ( o.message, o.argList );
                                     }) )
                                }
                               }
                      );
        this.grpCompService
            .getList<Result>()
            .subscribe ( res => {
                                if  ( res.errorList.length == 0 )  {
                                    this.grpCompList = res.objectList
                                    this.initForm()
                                }
                                else  {
                                     console.log ( res.errorList.map(function(o: any) {
                                         return new ResultError ( o.message, o.argList );
                                     }) )
                                }
                               }
                      );
        this.acceptanceClassService
            .getList<Result>()
            .subscribe ( res => {
                                if  ( res.errorList.length == 0 )  {
                                    this.acceptanceClassList = res.objectList
                                    this.acceptanceClassListSize = res.objectList.length
                                    this.initForm()
                                }
                                else  {
                                     console.log ( res.errorList.map(function(o: any) {
                                         return new ResultError ( o.message, o.argList );
                                     }) )
                                }
                               }
                      );
        
        this.initForm()
    }

    getMessage(key : string ) : string | undefined  {
        return this.messageService.getMessage ( key );
    }

    initForm ()  {
    
        if  ( this.authService.token == null )  {
        }
        else  {
            let jwt : JwtPayload = jwtDecode<JwtPayload>(this.authService.token)
            this.userService
                .getList<Result> ( jwt.sub! )
                .subscribe ( res => {
                                        if  ( res.errorList.length == 0 )  {
                                            this.user = res.objectList.map ( function(o: any) {
                                                                                                return new AsuUser ( o.id, o.username, o.samaccountname, o.valid, o.pass, o.firstname, o.surname, o.secondname, o.tcr, o.oficialName )
                                                                                               }
                                                                            )[0]
                                            this.aggregateService
                                                .getComponentSearchCondition<Result>(this.user.id)
                                                .subscribe ( result => {
                                                                        if  ( result.errorList.length == 0 )  {
                                                                            let asuCompNameSearchCondition : AsuCompNameSearchCondition = result.objectList[0]
                                                                            this.compNameSearchForm.setValue ( { compNameIDList      : asuCompNameSearchCondition.compNameIDList
                                                                                                              , type                : asuCompNameSearchCondition.type
                                                                                                              , value               : asuCompNameSearchCondition.value
                                                                                                              , name                : asuCompNameSearchCondition.name
                                                                                                              , considerLetterSize  : asuCompNameSearchCondition.considerLetterSize
                                                                                                              , pos                 : asuCompNameSearchCondition.pos
                                                                                                              , grpCompIDList       : asuCompNameSearchCondition.grpCompIDList
                                                                                                              , plantIDList         : asuCompNameSearchCondition.plantIDList
                                                                                                              , main                : asuCompNameSearchCondition.main
                                                                                                              , dependence          : asuCompNameSearchCondition.dependence
                                                                                                              , hand                : asuCompNameSearchCondition.hand
                                                                                                              , zip                 : asuCompNameSearchCondition.zip
                                                                                                              , rawMat              : asuCompNameSearchCondition.rawMat
                                                                                                              , account             : asuCompNameSearchCondition.account
                                                                                                              , ecoName             : asuCompNameSearchCondition.ecoName
                                                                                                              , findInFound         : asuCompNameSearchCondition.findInFound
                                                                                                              , eol                 : asuCompNameSearchCondition.eol
                                                                                                              , firstResult         : asuCompNameSearchCondition.firstResult
                                                                                                              , maxResults          : asuCompNameSearchCondition.maxResults
                                                                                                              , deliveryLong        : asuCompNameSearchCondition.deliveryLong
                                                                                                              , deliveryLongValue   : asuCompNameSearchCondition.deliveryLongValue
                                                                                                              , minNorm             : asuCompNameSearchCondition.minNorm
                                                                                                              , sortType            : asuCompNameSearchCondition.sortType
                                                                                                              , psp                 : asuCompNameSearchCondition.psp
                                                                                                              , acceptanceClassIDList: asuCompNameSearchCondition.acceptanceClassIDList
                                                                                                              }
                                                                                                            )
                                                                        }
                                                                        else  {
                                                                            console.log ( result.errorList.map(function(o: any) {
                                                                                return new ResultError ( o.message, o.argList )
                                                                            }) )
                                                                        }
                                                                      }
                                                          )
                                        }
                                        else  {
                                            console.log ( res.errorList.map(function(o: any) {
                                                return new ResultError ( o.message, o.argList )
                                            }) )
                                        }
                                   }
                         )
        }
                
    }

    search ( type : string )  {
        
        let asuCompNameSearchCondition : AsuCompNameSearchCondition = this.compNameSearchForm.value
        asuCompNameSearchCondition.type = type
        this.aggregateService
            .searchCompName ( this.user.id, asuCompNameSearchCondition )
            .subscribe ( res => {
                                // console.log ( res );
                                //this.router.config.
                                 
                                this.router.navigate ( ['componentsFound']
                                                    , { onSameUrlNavigation : 'reload'
                                                      , replaceUrl          : true
                                                      }
                                                    )
                                 
                                this.componentsFoundProdComponent.getFoundList()
                               }
                     )
        
    }
}
