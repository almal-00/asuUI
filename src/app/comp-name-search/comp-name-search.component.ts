import { Component, inject, OnInit }    from '@angular/core';
import {FormsModule}                    from '@angular/forms';

import { MessageService }   from "../services/message.service"
import { PlantService }     from "../services/plant.service"
import { GrpCompService }   from "../services/grp-comp.service"
import { Result }           from "../entity/result"
import { ResultError }      from "../entity/result-error"
import { AsuPlant }         from "../entity/asu-plant"
import { AsuGrpComp }       from "../entity/asu-grp-comp"

@Component ( { selector     : 'app-comp-name-search'
              , standalone  : true
              , imports     : [ FormsModule ]
              , templateUrl : './comp-name-search.component.html'
              , styleUrl    : './comp-name-search.component.css'
})
export class CompNameSearchComponent implements OnInit {
    
    messageService : MessageService = inject ( MessageService )
    plantService : PlantService = inject ( PlantService )
    grpCompService : GrpCompService = inject ( GrpCompService )
    
    plantList : AsuPlant[] = []
    grpCompList : AsuGrpComp[] = []
    
    ngOnInit(): void {
        
        this.plantService
            .getList<Result>()
            .subscribe ( res => {
                                if  ( res.errorList.length == 0 )  this.plantList = res.objectList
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
                                if  ( res.errorList.length == 0 )  this.grpCompList = res.objectList
                                else  {
                                     console.log ( res.errorList.map(function(o: any) {
                                         return new ResultError ( o.message, o.argList );
                                     }) )
                                }
                               }
                      );
               
    }

    getMessage(key : string ) : string | undefined  {
        return this.messageService.getMessage ( key );
    }

}
