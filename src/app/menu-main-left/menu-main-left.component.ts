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
         
        // this.dataSource.data = menuASU
         
        this.menuService
            .getRootMenu<Result>()
            .subscribe ( res => {
                                if  ( res.errorList.length == 0 )  {
                                    //this.dataSource.data = res.objectList
                                    console.log ( "MENU OK ! res.objectList.length = " + res.objectList.length )
                                    if  ( res.objectList.length > 0 )  {
                                        console.log ( "MENU OK ! res.objectList[0].childs = " + res.objectList[0].childMenuNodeList )
                                        this.dataSource.data = res.objectList[0].childMenuNodeList
                                    }
                                }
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
        return node.childs;
    };
    
    hasChildren = (index: number, node: MenuNode) => {
        //return node.childs !== undefined && node.childs.value.length > 0;
        return node.childMenuNodeList !== undefined && node.childMenuNodeList.length > 0;
    }
}
