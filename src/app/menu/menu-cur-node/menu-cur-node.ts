import { Component, Input } from '@angular/core';
import { MenuNode } from '../../entity/menuNode';
import { CompNameSearch } from '../../compname/comp-name-search/comp-name-search';
import { AsyncPipe, NgSwitch, NgSwitchCase, NgSwitchDefault } from '@angular/common';
import { MessagePipe } from '../../pipe/message-pipe';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'asu-menu-cur-node',
  imports: [CompNameSearch,NgSwitch, NgSwitchCase, NgSwitchDefault, MessagePipe,RouterLink, AsyncPipe],
  templateUrl: './menu-cur-node.html',
  styleUrl: './menu-cur-node.css',
})
export class MenuCurNode {

  @Input() nodeCurrent!: MenuNode

  getChildrenSize () {
        //if  ( this.nodeCurrent.childMenuNodeList == undefined )  return -1;
        //return this.nodeCurrent.childMenuNodeList.length;
        if  ( this.nodeCurrent.childs == undefined )  return -1;
        return this.nodeCurrent.childs().values.length;
    };
    
    getParent () {
        return  this.nodeCurrent.parentMenuNodeID;
    };

}
