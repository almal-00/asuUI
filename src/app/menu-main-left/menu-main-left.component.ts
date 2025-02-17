import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { MessageService }  from "../services/message.service"

@Component({
  selector: 'app-menu-main-left',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './menu-main-left.component.html',
  styleUrl: './menu-main-left.component.css'
})
export class MenuMainLeftComponent {
    
    messageService : MessageService = inject ( MessageService )
    
    getMessage(key : string ) : string | undefined  {
        return this.messageService.getMessage ( key );
    }
}
