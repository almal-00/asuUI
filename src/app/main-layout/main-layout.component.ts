import { Component } from '@angular/core';

import { MenuMainLeftComponent }            from '../menu-main-left/menu-main-left.component';
import { MenuMainLeftManageComponent }      from '../menu-main-left-manage/menu-main-left-manage.component';
import { MenuMainRightComponent }           from '../menu-main-right/menu-main-right.component';
import { MenuMainRightManageComponent }     from '../menu-main-right-manage/menu-main-right-manage.component';
import { MenuMainTopComponent }             from '../menu-main-top/menu-main-top.component';
import { MenuMainTopManageComponent }       from '../menu-main-top-manage/menu-main-top-manage.component';
import { MenuMainBottomComponent }          from '../menu-main-bottom/menu-main-bottom.component';
import { MenuMainBottomManageComponent }    from '../menu-main-bottom-manage/menu-main-bottom-manage.component';
import { MainArreaComponent }               from '../main-arrea/main-arrea.component';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [ MenuMainLeftManageComponent,   MenuMainLeftComponent
           , MenuMainRightManageComponent,  MenuMainRightComponent
           , MenuMainTopManageComponent,    MenuMainTopComponent
           , MenuMainBottomManageComponent, MenuMainBottomComponent
           , MainArreaComponent
           ],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.css'
})
export class MainLayoutComponent {
    
    menuLeftLeft    : string = "0px";
    menuLeftWidth   : string = "270px";
    menuLeftTop     : string = "0px";
    menuLeftBottom  : string = "0px";
   
    menuRightRight  : string = "0px";
    menuRightWidth  : string = "270px";
    menuRightTop    : string = "0px";
    menuRightBottom : string = "0px";
    
    menuTopLeft   : string = "270px";
    menuTopRight  : string = "270px";
    menuTopTop    : string = "0px";
    menuTopHeight : string = "70px";
    
    menuBottomLeft   : string = "270px";
    menuBottomRight  : string = "270px";
    menuBottomBottom : string = "0px";
    menuBottomHeight : string = "70px";
    
    mainArreaLeft   : string = "270px";
    mainArreaTop    : string = "70px";
    mainArreaRight  : string = "270px";
    mainArreaBottom : string = "70px";
    
    

    toggleLeftMenu() {
        
        if  ( this.menuLeftLeft === "0px" )  {
            this.menuLeftLeft = "-270px";
            this.menuTopLeft = "0px";
            this.mainArreaLeft = "0px";
            this.menuBottomLeft = "0px";
        }
        else  {
            this.menuLeftLeft = "0px";
            this.menuTopLeft = "270px";
            this.mainArreaLeft = "270px";
            this.menuBottomLeft = "270px";
        }
        
    }
    
    toggleTopMenu() {
        
        if  ( this.menuTopTop === "0px" )  {
            this.menuTopTop = "-70px";
            this.mainArreaTop = "0px";
        }
        else  {
            this.menuTopTop = "0px";
            this.mainArreaTop = "70px";
        }
    }
    
    toggleRightMenu() {
        
        if  ( this.menuRightRight === "0px" )  {
            this.menuRightRight = "-270px";
            this.mainArreaRight = "0px";
            this.menuTopRight = "0px";
            this.menuBottomRight = "0px";
        }
        else  {
            this.menuRightRight = "0px";
            this.mainArreaRight = "270px";
            this.menuTopRight = "270px";
            this.menuBottomRight = "270px";
        }
    }
    
    toggleBottomMenu() {
     
        if  ( this.menuBottomBottom === "0px" )  {
            this.menuBottomBottom = "-70px";
            this.mainArreaBottom = "0px";
        }
        else {
            this.menuBottomBottom = "0px";
            this.mainArreaBottom = "0px";
        }
    }
    
}
