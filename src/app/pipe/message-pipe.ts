import { inject, Pipe, PipeTransform } from '@angular/core';
import { MessageService } from '../service/message-service';
import { Observable, of, tap } from 'rxjs';

@Pipe({
  name: 'message',
})
export class MessagePipe implements PipeTransform {

  messageService = inject(MessageService)
  
  transform ( key: string, args?: string[] ) : Observable<string []> {

      if  ( key.trim().length == 0 )  return of ( [""] )
      return this.messageService.getMessage (key,args)
            
  }

}
