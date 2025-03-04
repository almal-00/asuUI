import { Component, Input, inject } from '@angular/core';
import { RouterLink } from '@angular/router'
import { NgIf, NgSwitch, NgSwitchCase, NgSwitchDefault } from "@angular/common"

import { MenuNode } from '../../environments/menuASU'
import { MessageService }  from "../services/message.service"
import { OkeiListComponent } from '../okei-list/okei-list.component'

@Component ( { selector: 'app-menu-cur-node'
              , standalone: true
              , imports: [ RouterLink
                         , NgIf, NgSwitch, NgSwitchCase, NgSwitchDefault
                         ]
              , templateUrl: './menu-cur-node.component.html'
              , styleUrl: './menu-cur-node.component.css'
              }
            )
export class MenuCurNode {
    
    @Input() nodeCurrent!: MenuNode;

    messageService : MessageService = inject ( MessageService )

    getMessage(key : string ) : string | undefined  {
        return this.messageService.getMessage ( key );
    }
}
