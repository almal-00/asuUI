import { Component, inject } from '@angular/core';

import { AsuProdSite } from '../entity/asu-prod-site'
import { MessageService }  from "../services/message.service"
import { ResultError } from '../entity/result-error'
import { Result } from '../entity/result'
import { ProdSiteService } from '../services/prod-site.service'

@Component({
  selector: 'app-prod-site-list',
  standalone: true,
  imports: [],
  templateUrl: './prod-site-list.component.html',
  styleUrl: './prod-site-list.component.css'
})
export class ProdSiteListComponent {
    
    prodSiteService : ProdSiteService = inject (ProdSiteService);
    messageService : MessageService = inject ( MessageService )
    
    prodSiteList : AsuProdSite [] = [];

    ngOnInit(): void {
    
        this.prodSiteService
            .getList<Result>()
            .subscribe ( res => {
                                if  ( res.errorList.length == 0 )  this.prodSiteList = res.objectList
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
