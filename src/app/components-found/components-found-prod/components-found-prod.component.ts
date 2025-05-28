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
import { AsuCompNameDisplay }           from "../../entity/asu-comp-name-display"
import { AsuUser }                      from "../../entity/asu-user"

@Component (
             { selector: 'app-components-found-prod'
             , standalone: true
             ,  imports: []
             ,  templateUrl: './components-found-prod.component.html'
             ,  styleUrl: './components-found-prod.component.css'
             }
           )
           
export class ComponentsFoundProdComponent implements OnInit {
    
    authService         : AuthService = inject ( AuthService )
    aggregateService    : AggregateService = inject ( AggregateService )
    messageService      : MessageService = inject ( MessageService )
    userService         : UserService = inject ( UserService )
    savedListService    : SavedListService = inject ( SavedListService )
    user                : AsuUser = new AsuUser ( 0, '', '', false, '', '', '', '', 0, '' )
    compNameFoundList   : AsuCompNameDisplay[] = []
    listNotEmpty        : boolean = false;
    router              : Router = inject(Router)
    selected            : boolean[] = []

    ngOnInit(): void {
    
        if  ( this.authService.token == null )  {
            this.compNameFoundList = [];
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
    
    onSubmit ()  {
        alert ( "!" )
    }
    
    showFormControls(form: any) {
        alert ( this.selected )
    }
    
}
