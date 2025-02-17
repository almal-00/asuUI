import { Pipe, PipeTransform, inject } from '@angular/core';
import { Observable, tap, catchError, throwError, switchMap } from 'rxjs';

import { MessageService }  from "../services/message.service"
import { ResultError } from '../entity/result-error'
import { Result } from '../entity/result'

@Pipe ( { name: 'i18n'
        , standalone: true
        }
      )
export class I18nPipe implements PipeTransform {
    
    value : string = ""
    
    messageService : MessageService = inject (MessageService)

    transform ( value   : string
             , ...args : any[]
             ) : any {
        this.value = value
        this.messageService
                   .getMessage<Result> ( value, args )
                   .subscribe ( res => {
                                        if  ( res.errorList.length === 0 )  {
                                            let ret = ""
                                            for ( let i = 0; i < res.objectList.length; i++ )  ret = res.objectList[i];
                                            this.value = ret;
                                            alert ( this.value );
                                            return  this.value;
                                        }
                                        
                                        console.log ( res.errorList.map(function(o: any) {
                                                    return new ResultError ( o.message, o.argList );
                                                        }) 
                                                    )
                                        this.value =  "error";
                                        return "error";
                                      }
                             );                   
        return this.value;
    }

}
