import { Component, Input, inject } from '@angular/core';
import { RouterLink } from '@angular/router'
import { NgIf, NgSwitch, NgSwitchCase, NgSwitchDefault } from "@angular/common"

import { MenuNode } from '../../environments/menuASU'
import { MessageService }  from "../services/message.service"
import { OkeiListComponent } from '../okei-list/okei-list.component'
import { CompNameSearchComponent } from '../comp-name-search/comp-name-search.component'

@Component ( { selector: 'app-menu-cur-node'
              , standalone: true
              , imports: [ RouterLink
                         , NgIf, NgSwitch, NgSwitchCase, NgSwitchDefault
                         , CompNameSearchComponent
                         ]
              , templateUrl: './menu-cur-node.component.html'
              , styleUrl: './menu-cur-node.component.css'
              }
            )
export class MenuCurNode {
    
    @Input() nodeCurrent!: MenuNode;

    messageService : MessageService = inject ( MessageService )
    compNameSearchForm : string = "<app-comp-name-search></app-comp-name-search>"

    getMessage(key : string ) : string | undefined  {
        return this.messageService.getMessage ( key );
    }
    
    getChildrenSize () {
        //if  ( this.nodeCurrent.childMenuNodeList == undefined )  return -1;
        //return this.nodeCurrent.childMenuNodeList.length;
        if  ( this.nodeCurrent.childs == undefined )  return -1;
        return this.nodeCurrent.childs.value.length;
    };
    
    getParent () {
        return  this.nodeCurrent.parentMenuNodeID;
    };
}
