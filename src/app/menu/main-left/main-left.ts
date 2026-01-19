import { Component, inject, OnInit } from '@angular/core'
import { MessagePipe } from '../../pipe/message-pipe'
import { Auth } from '../../auth/auth'
import { AsyncPipe } from '@angular/common'
import { jwtDecode } from "jwt-decode"
import { UserService } from '../../service/user-service'
import { MenuNode, MenuNodeType } from '../../entity/menuNode'
import { MatTreeModule, MatTreeNestedDataSource } from '@angular/material/tree'
import { NestedTreeControl } from '@angular/cdk/tree'
import { MenuService } from '../../service/menu-service'
import { concatMap, Observable, of, tap } from 'rxjs'
import { MatIconModule } from '@angular/material/icon'
import { MatButtonModule } from '@angular/material/button'
import { MenuCurNode } from '../menu-cur-node/menu-cur-node'
import { NgSwitch, NgStyle } from "@angular/common"

@Component({
  selector: 'asu-main-left',
  imports: [MessagePipe, AsyncPipe, MatTreeModule, MatIconModule, MatButtonModule, MenuCurNode, NgSwitch, NgStyle],
  templateUrl: './main-left.html',
  styleUrl: './main-left.css',
})
export class MainLeft implements OnInit {

  auth = inject(Auth)
  userService = inject(UserService)
  asuUser$ = this.userService.loadUser(jwtDecode(this.auth.getToken())["sub"]!.split(/[:]+/)[2])

  menuService = inject(MenuService)
  dataSource = new MatTreeNestedDataSource<MenuNode>()
  treeControl = new NestedTreeControl<MenuNode>(node => node.childMenuNodeList)
  treeData$: Observable<MenuNode> = of(new MenuNode(
      0
    , "initial"
    , new MenuNodeType(
        0
      , 0
      , "initial"
      )
    , 0
    , 0
    , ""
    , ""
    , []))
  isLoading = true

  myIconColor: string = "green"
  recursive: boolean = false

  ngOnInit(): void {

    // загрузка меню асинхронно
    this.treeData$ = this.asuUser$
    .pipe(
      concatMap(asuUser => {
        // здесь возвращается верний список меню
        return this.menuService.getRootMenu(asuUser.id)
      }),
      tap(menuNode => this.curNode(menuNode)),
      tap ( () => this.isLoading = false )
    )

  }

  // Формирование текущего/всех узла/ов меню.
  curNode ( menuNode: MenuNode
          , parentMenuNode?: MenuNode
  ) {

    // console.log("MainLeft.curNode: menuNode.childMenuNodeList.length = " + menuNode.childMenuNodeList.length)
    let curMenuNodeList: MenuNode[] = []
    for (let i = 0; i < menuNode.childMenuNodeList.length; i++) {
      let o: any = menuNode.childMenuNodeList[i];
      // console.log("MainLeft.curNode: o = " + JSON.stringify(o))
      let curMenuNode: MenuNode = new MenuNode(
          o.id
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
      curMenuNodeList.push(curMenuNode);
      if (parentMenuNode != null) parentMenuNode.childMenuNodeList.push(curMenuNode);
      this.curNode(menuNode.childMenuNodeList[i], curMenuNode);
    }
    if (parentMenuNode == null) this.dataSource.data = curMenuNodeList
  }

  getChildren = (node: MenuNode) => {
    return node.childs;
  };

  hasChildren = (index: number, node: MenuNode) => {
    return node.childs !== undefined && node.childs().length > 0;
  }

  logNode(node: MenuNode) {
    //console.log(node)
    //console.log(this.treeControl.isExpanded(node))
  }
}