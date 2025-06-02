import { Component, inject, OnInit } from '@angular/core';
import { MatTabsModule } from '@angular/material/tabs';

import { ModulesFoundProdComponent }    from './modules-found-prod/modules-found-prod.component';
import { ModulesFoundConstrComponent }  from './modules-found-constr/modules-found-constr.component';
import { MessageService }               from "../services/message.service"

@Component ( { selector: 'app-modules-found'
              , standalone: true
              , imports: [MatTabsModule,ModulesFoundProdComponent,ModulesFoundConstrComponent]
              , templateUrl: './modules-found.component.html'
              , styleUrl: './modules-found.component.css'
              }
            )
export class ModulesFoundComponent implements OnInit {
    
    messageService  : MessageService = inject ( MessageService )
    
    prodModuleTitle : string = ""
    constrModuleTitle : string = ""
    
    ngOnInit(): void {
         
        this.prodModuleTitle = this.messageService.getMessage ( "foundModuleList.productionModules.title" ) || "foundModuleList.productionModules.title"
        this.constrModuleTitle = this.messageService.getMessage ( "foundModuleList.constructorModules.title" ) || "foundModuleList.constructorModules.title"
          
        
    }

    getMessage(key : string ) : string | undefined  {
        return this.messageService.getMessage ( key )
    }
    
    selectedTabChange(data: any) {
        // alert ( "!" )
        this.prodModuleTitle = this.messageService.getMessage ( "foundModuleList.productionModules.title" ) || "foundModuleList.productionModules.title"
        this.constrModuleTitle = this.messageService.getMessage ( "foundModuleList.constructorModules.title" ) || "foundModuleList.constructorModules.title"
    }
    
}
