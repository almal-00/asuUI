import { Component, inject, OnInit, Injectable, ViewEncapsulation, ViewChild }    from '@angular/core'
import { FormBuilder, FormControl, FormGroup, Validators, FormsModule, ReactiveFormsModule, FormArray }       from "@angular/forms";
import { MatTableDataSource, MatTableModule }           from '@angular/material/table'
import { jwtDecode, JwtPayload }        from "jwt-decode"
import { NgOptimizedImage }             from '@angular/common'
import { Router }                       from '@angular/router'
import {MatMenuModule,MatMenuTrigger}   from '@angular/material/menu';
import {MatButtonModule}                from '@angular/material/button';

import { AuthService }                  from "../../services/auth.service"
import { MessageService }               from "../../services/message.service"
import { AggregateService }             from "../../services/aggregate.service"
import { SavedListService }             from "../../services/saved-list.service"
import { UserService }                  from "../../services/user.service"
import { Result }                       from "../../entity/result"
import { ResultError }                  from "../../entity/result-error"
import { AsuSavedList }                 from "../../entity/asu-saved-list"
import { AsuCompNameDisplay }           from "../../entity/asu-comp-name-display"
import { AsuUser }                      from "../../entity/asu-user"

@Injectable({
  providedIn: 'root'
})

@Component (
             { selector: 'app-components-found-prod'
             , standalone: true
             , imports: [ FormsModule, ReactiveFormsModule, MatButtonModule, MatMenuModule, MatTableModule ]
             , templateUrl: './components-found-prod.component.html'
             , styleUrl: './components-found-prod.component.css'
             , encapsulation: ViewEncapsulation.None
             }
           )
           
export class ComponentsFoundProdComponent implements OnInit {
    
    @ViewChild('triggerSaveList') triggerSaveList: MatMenuTrigger | undefined;
    @ViewChild('triggerView') triggerView: MatMenuTrigger | undefined;
    
    router              : Router = inject(Router)
    authService         : AuthService = inject ( AuthService )
    aggregateService    : AggregateService = inject ( AggregateService )
    messageService      : MessageService = inject ( MessageService )
    userService         : UserService = inject ( UserService )
    savedListService    : SavedListService = inject ( SavedListService )
    formBuilder         : FormBuilder = inject ( FormBuilder );
    
    user                : AsuUser = new AsuUser ( 0, '', '', false, '', '', '', '', 0, '' )
    compNameFoundList   : AsuCompNameDisplay[] = []
    compNameFoundListSize : number = 0
    public displayedColumns : string[] = [ 'npp'
                                         , 'pos'
                                         , 'hand'
                                         , 'zip'
                                         , 'account'
                                         ];
    listNotEmpty        : boolean = false
    selected            : boolean[] = []
    
    isGrpCompHead = (index : number, asuCompNameDisplay : AsuCompNameDisplay) => asuCompNameDisplay.className == 'asuGrpComp'
    isCompName   = (index : number, asuCompNameDisplay : AsuCompNameDisplay ) => asuCompNameDisplay.className == 'asuCompName'
    
    compNameFoundForm   : FormGroup = this.formBuilder.group (  { selected: this.formBuilder.array([])
                                                                , quan    : this.formBuilder.array([])
                                                                }
                                                             )
    compNameSaveListForm   : FormGroup = new FormGroup ( {  name    : new FormControl('')
                                                         ,  comment : new FormControl('')
                                                         }
                                                       );
    viewForm   : FormGroup = new FormGroup ( {  npp     : new FormControl(true)
                                             ,  onoff   : new FormControl(true)
                                             ,  quan    : new FormControl(true)
                                             ,  pos     : new FormControl(true)
                                             ,  hand    : new FormControl(true)
                                             ,  arch    : new FormControl(true)
                                             ,  account : new FormControl(true)
                                             ,  eol     : new FormControl(true)
                                             ,  bunch   : new FormControl(true)
                                             ,  rawmat  : new FormControl(true)
                                             ,  nameasu : new FormControl(true)
                                             ,  nameeco : new FormControl(true)
                                             ,  minnorm : new FormControl(true)
                                             ,  dellong : new FormControl(true)
                                             ,  expiday : new FormControl(true)
                                             ,  submod  : new FormControl(true)
                                             ,  stocks  : new FormControl(true)
                                             ,  plants  : new FormControl(true)
                                             ,  psp     : new FormControl(true)
                                             ,  accclass: new FormControl(true)
                                             }
                                           );
    savedListList : AsuSavedList[] = [];
    /*
    constructor ( private formBuilder: FormBuilder )  {
        
        const defaultSelected   : AsuCompNameDisplay[] = []
        const defaultQuan       : AsuCompNameDisplay[] = []
          
        this.compNameFoundForm = this.formBuilder
                                     .group ( { selected: this.formBuilder.array (
                                                                                    this.compNameFoundList.map(x => defaultSelected.indexOf(x) > -1)
                                                                                )
                                              , quan: this.formBuilder.array (
                                                                                this.compNameFoundList.map(x => defaultQuan.indexOf(x) > -1)
                                                                            )
                                              }
                                            )
                                             
        this.compNameFoundForm = this.formBuilder
                                     .group ( { selected: new FormArray([])
                                              , quan: new FormArray([])
                                              }
                                            )
         
    }*/

    ngOnInit(): void {
          
        this.getSavedList()  
        this.getFoundList()
        
    }
    
    getSavedList ()  {
        if  ( this.authService.token == null )  {
            this.compNameFoundList = []
            this.compNameFoundListSize = 0
            this.listNotEmpty = false;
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
                                        this.savedListService
                                            .getComponentList<Result>(this.user.id)
                                            .subscribe ( result => {
                                                                    if  ( result.errorList.length == 0 )  {
                                                                        this.savedListList = result.objectList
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
    
    getFoundList()  {
        if  ( this.authService.token == null )  {
            this.compNameFoundList = []
            this.compNameFoundListSize = 0
            this.listNotEmpty = false;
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
                                            .getFoundComponentList<Result>(this.user.id)
                                            .subscribe ( result => {
                                                                    if  ( result.errorList.length == 0 )  {
                                                                        this.compNameFoundList = result.objectList
                                                                        this.listNotEmpty = this.compNameFoundList.length == 0 ? false : true;
                                                                        this.compNameFoundListSize = this.compNameFoundList.length == 0 ? 0 : this.compNameFoundList[this.compNameFoundList.length-1].index
                                                                        
                                                                        this.compNameFoundForm = this.formBuilder.group ( { selected: this.formBuilder.array(this.compNameFoundList.map(a => a.selected))
                                                                                                                          , quan    : this.formBuilder.array(this.compNameFoundList.map(a => 1))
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
    
    getMessage(key : string ) : string | undefined  {
        return this.messageService.getMessage ( key )
    }
    
    clearAll() : void  {
        
        
        if  ( this.authService.token == null )  {
            this.compNameFoundList = []
            this.compNameFoundListSize = 0
            this.listNotEmpty = false;
        }
        else  {
            let jwt : JwtPayload = jwtDecode<JwtPayload>(this.authService.token)
            this.userService
                .getList<Result> ( jwt.sub! )
                .subscribe ( res => {
                                        this.aggregateService
                                            .foundCompNameClearNotSelected ( this.user.id, [] )
                                            .subscribe ( res => {
                                                                // console.log ( res );
                                                                //this.router.config.
                                                                /*
                                                                this.router.navigate ( ['componentsFound']
                                                                                    , { onSameUrlNavigation : 'reload'
                                                                                      , replaceUrl          : true
                                                                                      }
                                                                                    )
                                                                */
                                                                this.getFoundList()
                                                               }
                                                     )
                                   }
                          )
        }
        
        
                     
    }
    
    clearSelected() : void  {
        
        let compNameIDList = []
        for ( let i = 0; i < this.compNameFoundList.length; i++ )  {
            if  ( this.compNameFoundForm.value.selected[i] === true )  compNameIDList.push ( this.compNameFoundList[i].asuCompNameID )
        }
        
        if  ( this.authService.token == null )  {
            this.compNameFoundList = []
            this.compNameFoundListSize = 0
            this.listNotEmpty = false;
        }
        else {
            let jwt : JwtPayload = jwtDecode<JwtPayload>(this.authService.token)
            this.userService
                .getList<Result> ( jwt.sub! )
                .subscribe ( res => {
                                        this.aggregateService
                                            .foundCompNameClearSelected ( this.user.id, compNameIDList )
                                            .subscribe ( res => {
                                                                // console.log ( res );
                                                                //this.router.config.
                                                                /*
                                                                this.router.navigate ( ['componentsFound']
                                                                                    , { onSameUrlNavigation : 'reload'
                                                                                      , replaceUrl          : true
                                                                                      }
                                                                                    )
                                                                                    */
                                                                this.getFoundList()
                                                               }
                                                     )
                                   }
                          )
        }
        
                                        
    }
    
    clearNotSelected() : void  {
        
        let compNameIDList = []
        for ( let i = 0; i < this.compNameFoundList.length; i++ )  {
            if  ( this.compNameFoundForm.value.selected[i] === true )  compNameIDList.push ( this.compNameFoundList[i].asuCompNameID )
        }
        if  ( this.authService.token == null )  {
            this.compNameFoundList = []
            this.compNameFoundListSize = 0
            this.listNotEmpty = false;
        }
        else  {
            let jwt : JwtPayload = jwtDecode<JwtPayload>(this.authService.token)
            this.userService
                .getList<Result> ( jwt.sub! )
                .subscribe ( res => {
                                    this.aggregateService
                                        .foundCompNameClearNotSelected ( this.user.id, compNameIDList )
                                        .subscribe ( res => {
                                                            // console.log ( res );
                                                            //this.router.config.
                                                            /*
                                                            this.router.navigate ( ['componentsFound']
                                                                                , { onSameUrlNavigation : 'reload'
                                                                                  , replaceUrl          : true
                                                                                  }
                                                                                )
                                                            */
                                                            this.getFoundList()
                                                           }
                                                 )
                                   }
                          )
        }
                                    
    }
    
    loadSavedList ( savedListID : number  ) : void  {
        alert ( savedListID )
    }
    
    saveList () : void {
        alert ( this.compNameSaveListForm.value.name + " : " + this.compNameSaveListForm.value.comment )
        this.triggerSaveList?.closeMenu()
        
    }
    
    changeView ( name : string ) : void {
        alert ( name + " = " + this.viewForm?.get(name)?.value )
    }
    
    getDisplayedColumns ()  : string[]  {
        return this.displayedColumns
    }
}
