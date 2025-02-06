import { Component, inject } from '@angular/core';
import { JsonPipe } from '@angular/common';

import { AsuOkei } from '../entity/asu-okei'
import { ResultError } from '../entity/result-error'
import { Result } from '../entity/result'
import { OkeiService } from '../services/okei.service'
import { Observable } from 'rxjs'

@Component({
  selector: 'app-okei-list',
  standalone: true,
  imports: [JsonPipe],
  templateUrl: './okei-list.component.html',
  styleUrl: './okei-list.component.css'
})
export class OkeiListComponent {
  
    okeiService : OkeiService = inject (OkeiService);
    
    okeiList : AsuOkei [] = [];
    
    ngOnInit(): void {
    
        this.okeiService
            .getList<Result>()
            .subscribe ( res => {
                                if  ( res.errorList.length == 0 )  this.okeiList = res.objectList
                                else  {
                                     console.log ( res.errorList.map(function(o: any) {
                                         return new ResultError ( o.message, o.argList );
                                     }) )
                                }
                               }
                      );
        
    }

}
