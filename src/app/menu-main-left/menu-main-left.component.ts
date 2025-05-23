import { Component, inject, OnInit, ElementRef } from '@angular/core'
import { RouterLink } from '@angular/router'
import { NestedTreeControl } from '@angular/cdk/tree'
import { MatTreeNestedDataSource, MatTreeModule } from '@angular/material/tree'
import { MatIconModule } from '@angular/material/icon'
import { MatButtonModule } from '@angular/material/button'
import { NgIf, NgSwitch, NgStyle } from "@angular/common"
import { jwtDecode, JwtPayload } from "jwt-decode";

import { MatIconButtonSizesModule } from 'mat-icon-button-sizes';

import { AuthService }      from "../services/auth.service"
import { MessageService }   from "../services/message.service"
import { MenuService }      from "../services/menu.service"
import { UserService }      from "../services/user.service"
import { MenuCurNode }      from "../menu-cur-node/menu-cur-node.component"
import { MenuNode, MenuNodeType } from '../../environments/menuASU'
import { AsuUser }  from "../entity/asu-user"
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
    
    dataSource  : MatTreeNestedDataSource<MenuNode>
    menuHeight  : string = "200px"
    recursive   : boolean = false
    treeControl : NestedTreeControl<MenuNode>
    myIconColor : string = "green"
    user        : AsuUser = new AsuUser ( 0, '', '', false, '', '', '', '', 0, '' )
    
    constructor ( private elementRef : ElementRef )  {
         this.dataSource = new MatTreeNestedDataSource();
         this.treeControl = new NestedTreeControl<MenuNode>(this.getChildren);
         
    }
     
    authService     : AuthService = inject ( AuthService )
    messageService  : MessageService = inject ( MessageService )
    menuService     : MenuService = inject ( MenuService )
    userService     : UserService = inject ( UserService )
    
    ngOnInit(): void {
         
        // this.user = this.authService.token == null ? "" : window.atob(this.authService.token)
        if  ( this.authService.token != null )  {
            let jwt : JwtPayload = jwtDecode<JwtPayload>(this.authService.token)
            this.userService
                .getList<Result> ( jwt.sub! )
                .subscribe ( res => {
                                    if  ( res.errorList.length == 0 )  {
                                        this.user = res.objectList.map ( function(o: any) {
                                                                                            return new AsuUser ( o.id, o.username, o.samaccountname, o.valid, o.pass, o.firstname, o.surname, o.secondname, o.tcr, o.oficialName )
                                                                                           }
                                                                        )[0]
                                        /* загрузка меню*/
                                        this.menuService
                                            .getRootMenu<Result>(this.user.id)
                                            .subscribe ( result => {
                                                                    if  ( result.errorList.length == 0 )  this.curNode ( result.objectList[0] );
                                                                    else  {
                                                                         console.log ( result.errorList.map(function(o: any) {
                                                                             return new ResultError ( o.message, o.argList );
                                                                         }) )
                                                                      }
                                                                  }
                                                      )                 
                                    }
                                    else  {
                                         console.log ( res.errorList.map(function(o: any) {
                                             return new ResultError ( o.message, o.argList )
                                         }) )
                                    }
                                   }
                          )
        }
        
        
    }
    
    /* Формирование текущего узла меню. */
    curNode ( menuNode          : MenuNode
            , parentMenuNode?   : MenuNode
            )  {
        
        let curMenuNodeList : MenuNode[] = []         
        for ( let i = 0; i < menuNode.childMenuNodeList.length; i++ )  {
            let o : any = menuNode.childMenuNodeList[i];
            let  curMenuNode : MenuNode = new MenuNode ( o.id
                                                        , o.item
                                                        , new MenuNodeType ( o.menuNodeType.id
                                                                            , o.menuNodeType.code
                                                                            , o.menuNodeType.name
                                                                            )
                                                        , o.parentMenuNodeID
                                                        , o.ord
                                                        , o.route
                                                        , o.fnames
                                                        , []
                                                        )
            curMenuNodeList.push ( curMenuNode ); 
            if  ( parentMenuNode != null )  parentMenuNode.childMenuNodeList.push (curMenuNode);            
            this.curNode ( menuNode.childMenuNodeList[i], curMenuNode );
        }    
        if  ( parentMenuNode == null )  this.dataSource.data = curMenuNodeList
    }
    
    getMessage(key : string ) : string | undefined  {
        return this.messageService.getMessage ( key );
    }
    
    getChildren = (node: MenuNode) => {
        return node.childs;
    };
    
    hasChildren = (index: number, node: MenuNode) => {
        return node.childs !== undefined && node.childs.value.length > 0;
    }
    
    logNode ( node : MenuNode ){
        console.log ( node )
        console.log ( this.treeControl.isExpanded(node) )
    }
}
