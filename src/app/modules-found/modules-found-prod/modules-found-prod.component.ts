import { Component, inject, OnInit }    from '@angular/core'
import { FormsModule }                  from '@angular/forms'
import { MatTableDataSource }           from '@angular/material/table'
import { jwtDecode, JwtPayload }        from "jwt-decode"
import { NgOptimizedImage }             from '@angular/common'
import { Router }                       from '@angular/router'

import { AuthService }                  from "../../services/auth.service"
import { MessageService }               from "../../services/message.service"
import { AggregateService }             from "../../services/aggregate.service"
import { SavedListService }             from "../../services/saved-list.service"
import { UserService }                  from "../../services/user.service"
import { Result }                       from "../../entity/result"
import { ResultError }                  from "../../entity/result-error"
import { AsuSavedList }                 from "../../entity/asu-saved-list"
import { AsuModuleDisplay }             from "../../entity/asu-module-display"
import { AsuUser }                      from "../../entity/asu-user"

@Component ( { selector     : 'app-modules-found-prod'
              , standalone  : true
              , imports     : [ FormsModule, NgOptimizedImage ]
              , templateUrl : './modules-found-prod.component.html'
              , styleUrl    : './modules-found-prod.component.css'
              }
            )
export class ModulesFoundProdComponent implements OnInit {
    
    authService     : AuthService = inject ( AuthService )
    aggregateService: AggregateService = inject ( AggregateService )
    messageService  : MessageService = inject ( MessageService )
    userService     : UserService = inject ( UserService )
    savedListService: SavedListService = inject ( SavedListService )
    user            : AsuUser = new AsuUser ( 0, '', '', false, '', '', '', '', 0, '' )
    moduleFoundList : AsuModuleDisplay[] = []
    listNotEmpty    : boolean = false;
    router          : Router = inject(Router)
    selected        : boolean[] = []

    ngOnInit(): void {
        
        if  ( this.authService.token == null )  {
            this.moduleFoundList = [];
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
                                            .getFoundModuleList<Result>(this.user.id)
                                            .subscribe ( result => {
                                                                    if  ( result.errorList.length == 0 )  {
                                                                        this.moduleFoundList = result.objectList
                                                                        this.listNotEmpty = this.moduleFoundList.length == 0 ? false : true;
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
    
    packingHistory ( moduleID : string ) {
        
        const url = this.router.serializeUrl (
            //this.router.createUrlTree ( [location.pathname.substring(0,location.pathname.indexOf("/",1)) +  '/packingHistory?moduleID='+moduleID] )
            this.router.createUrlTree ( [location.pathname.substring(0,location.pathname.indexOf("/",1)) +  '/packingHistory/' + moduleID] )
        )

        window.open ( url )
        
    }
    
    onSubmit ()  {
        alert ( "!" )
    }
    
    showFormControls(form: any) {
        alert ( this.selected )
    }
    
    
}
