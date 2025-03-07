import { Component, inject } from '@angular/core'
import { RouterLink } from '@angular/router'
import { NestedTreeControl } from '@angular/cdk/tree'
import { MatTreeNestedDataSource, MatTreeModule } from '@angular/material/tree'
import { MatIconModule } from '@angular/material/icon'
import { MatButtonModule } from '@angular/material/button'
import { NgIf, NgSwitch, NgStyle } from "@angular/common"

import { MatIconButtonSizesModule } from 'mat-icon-button-sizes';

import { MessageService }  from "../services/message.service"
import { MenuCurNode } from "../menu-cur-node/menu-cur-node.component"
import { menuASU, MenuNode } from '../../environments/menuASU'

@Component ( { selector: 'app-menu-main-left'
             , standalone: true
             , imports: [ RouterLink
                        , MatTreeModule, MatIconModule, MatButtonModule
                        , NgIf, NgSwitch, NgStyle
                        , MenuCurNode
                        , MatIconButtonSizesModule
                        ]
             , templateUrl: './menu-main-left.component.html'
             , styleUrl: './menu-main-left.component.css'
             }
           )
export class MenuMainLeftComponent {
    
    dataSource: MatTreeNestedDataSource<MenuNode>
    menuHeight : string = "200px"
    recursive: boolean = false
    treeControl: NestedTreeControl<MenuNode>
    myIconColor : string = "green"
    
    constructor ( )  {

         this.dataSource = new MatTreeNestedDataSource();
         this.dataSource.data = menuASU;
         this.treeControl = new NestedTreeControl<MenuNode>(this.getChildren);
     }
    
    messageService : MessageService = inject ( MessageService )
    
    getMessage(key : string ) : string | undefined  {
        return this.messageService.getMessage ( key );
    }
    
    getChildren = (node: MenuNode) => {
        return node.childMenuNodeList;
    };

    hasChildren = (index: number, node: MenuNode) => {
        return node.childMenuNodeList.value.length > 0;
    }
}
