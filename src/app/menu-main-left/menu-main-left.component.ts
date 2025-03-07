import { Component, inject, OnInit } from '@angular/core'
import { RouterLink } from '@angular/router'
import { NestedTreeControl } from '@angular/cdk/tree'
import { MatTreeNestedDataSource, MatTreeModule } from '@angular/material/tree'
import { MatIconModule } from '@angular/material/icon'
import { MatButtonModule } from '@angular/material/button'
import { NgIf, NgSwitch, NgStyle } from "@angular/common"

import { MatIconButtonSizesModule } from 'mat-icon-button-sizes';

import { MessageService }  from "../services/message.service"
import { MenuService }  from "../services/menu.service"
import { MenuCurNode } from "../menu-cur-node/menu-cur-node.component"
import { menuASU, MenuNode } from '../../environments/menuASU'
import { Result }  from "../entity/result"
import { ResultError }  from "../entity/result-error"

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
export class MenuMainLeftComponent implements OnInit {
    
    dataSource: MatTreeNestedDataSource<MenuNode>
    menuHeight : string = "200px"
    recursive: boolean = false
    treeControl: NestedTreeControl<MenuNode>
    myIconColor : string = "green"
    
    constructor ( )  {

         this.dataSource = new MatTreeNestedDataSource();
         //this.dataSource.data = menuASU;
         this.treeControl = new NestedTreeControl<MenuNode>(this.getChildren);
    }
     
    messageService : MessageService = inject ( MessageService )
    menuService : MenuService = inject ( MenuService )
    
    ngOnInit(): void {
         
        
        this.menuService
            .getRootMenu<Result>()
            .subscribe ( res => {
                                if  ( res.errorList.length == 0 )  this.dataSource.data = res.objectList
                                else  {
                                     console.log ( res.errorList.map(function(o: any) {
                                         return new ResultError ( o.message, o.argList );
                                     }) )
                                }
                               }
                      );
    
    
    }
    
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
