import { Component, inject, OnInit } from '@angular/core';
import { MatTabsModule } from '@angular/material/tabs';

import { ComponentsFoundProdComponent }     from './components-found-prod/components-found-prod.component';
import { ComponentsFoundProdExtComponent }  from './components-found-prod-ext/components-found-prod-ext.component';
import { ComponentsFoundConstrComponent }   from './components-found-constr/components-found-constr.component';
import { MessageService }                   from "../services/message.service"

@Component ( 
             { selector     : 'app-components-found'
             , standalone   : true
             , imports      : [ MatTabsModule, ComponentsFoundProdComponent, ComponentsFoundProdExtComponent, ComponentsFoundConstrComponent ]
             , templateUrl  : './components-found.component.html'
             , styleUrl     : './components-found.component.css'
             }
           )
export class ComponentsFoundComponent implements OnInit {
    
    messageService  : MessageService = inject ( MessageService )
    
    prodComponentTitle      : string = ""
    prodComponentExtTitle   : string = ""
    constrComponentTitle    : string = ""

    ngOnInit(): void {
         
        // console.log ( "ComponentsFound.ngOnInit" )
        this.prodComponentTitle    = this.messageService.getMessage ( "foundCompList.productionComponents.title"     ) || "foundCompList.productionComponents.title"
        this.prodComponentExtTitle = this.messageService.getMessage ( "foundCompList.productionComponents.ext.title" ) || "foundCompList.productionComponents.ext.title"
        this.constrComponentTitle  = this.messageService.getMessage ( "foundCompList.engineeringComponents.title"    ) || "foundCompList.engineeringComponents.title"
         
    }
    
    getMessage(key : string ) : string | undefined  {
        return this.messageService.getMessage ( key )
    }
    
    selectedTabChange(data: any) {
        // alert ( "!" )
        this.prodComponentTitle    = this.messageService.getMessage ( "foundCompList.productionComponents.title"     ) || "foundCompList.productionComponents.title"
        this.prodComponentExtTitle = this.messageService.getMessage ( "foundCompList.productionComponents.ext.title" ) || "foundCompList.productionComponents.ext.title"
        this.constrComponentTitle  = this.messageService.getMessage ( "foundCompList.engineeringComponents.title"    ) || "foundCompList.engineeringComponents.title"
    }
}
