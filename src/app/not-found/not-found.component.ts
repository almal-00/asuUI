import { Component, inject } from '@angular/core';

import { MessageService }               from "../services/message.service"

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [],
  templateUrl: './not-found.component.html',
  styleUrl: './not-found.component.css'
})
export class NotFoundComponent {

    messageService  : MessageService = inject ( MessageService )

    getMessage(key : string ) : string | undefined  {
        return this.messageService.getMessage ( key )
    }
    
}
