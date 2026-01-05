import { inject, Pipe, PipeTransform } from '@angular/core';
import { MessageService } from '../service/message-service';
import { Observable, tap } from 'rxjs';

@Pipe({
  name: 'message',
})
export class MessagePipe implements PipeTransform {

  messageService = inject(MessageService)
  
  transform ( key: string, ...args: string[] ) : Observable<string []> {

      return this.messageService.getMessage (key,args)
      // .pipe ( tap ( val => {
      //               // console.log ( "MessagePipe.transform: val = " + JSON.stringify(val) )
      //         })
      // )
      
  }

}
