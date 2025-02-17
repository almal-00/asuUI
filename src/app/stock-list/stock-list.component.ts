import { Component, inject } from '@angular/core';
import { JsonPipe } from '@angular/common';

import { AsuStock } from '../entity/asu-stock'
import { MessageService }  from "../services/message.service"
import { ResultError } from '../entity/result-error'
import { Result } from '../entity/result'
import { StockService } from '../services/stock.service'
import { Observable } from 'rxjs'

@Component({
  selector: 'app-stock-list',
  standalone: true,
  imports: [],
  templateUrl: './stock-list.component.html',
  styleUrl: './stock-list.component.css'
})
export class StockListComponent {
    
    stockService : StockService = inject (StockService);
    messageService : MessageService = inject ( MessageService )
    
    stockList : AsuStock [] = [];
    
    ngOnInit(): void {
    
        this.stockService
            .getList<Result>()
            .subscribe ( res => {
                                if  ( res.errorList.length == 0 )  this.stockList = res.objectList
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
