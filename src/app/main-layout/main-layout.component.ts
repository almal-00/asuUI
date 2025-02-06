import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { MenuMainLeftComponent }    from '../menu-main-left/menu-main-left.component';
import { MenuMainRightComponent }   from '../menu-main-right/menu-main-right.component';
import { MenuMainTopComponent }     from '../menu-main-top/menu-main-top.component';
import { MenuMainBottomComponent }  from '../menu-main-bottom/menu-main-bottom.component';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterOutlet,MenuMainLeftComponent,MenuMainRightComponent,MenuMainTopComponent,MenuMainBottomComponent],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.css'
})
export class MainLayoutComponent {

}
