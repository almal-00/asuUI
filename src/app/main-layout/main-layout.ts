import { Component, ElementRef, inject, OnInit } from '@angular/core'

import { MainTop }  from '../menu/main-top/main-top'
import { MainLeft } from '../menu/main-left/main-left'
import { MainBottom }  from '../menu/main-bottom/main-bottom'
import { MainRight } from '../menu/main-right/main-right'
import { MainArrea } from '../main-arrea/main-arrea'

@Component({
  selector: 'asu-main-layout',
  imports: [MainTop,MainLeft,MainBottom,MainRight,MainArrea],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.css',
})
export class MainLayout implements OnInit {

  elementRef = inject ( ElementRef )

  gridTemplateRows : string = "5% 90% 5%"

  ngOnInit(): void {

    this.elementRef.nativeElement.style.setProperty ("--result-background-color", "#fdf5e6" )
    this.elementRef.nativeElement.style.setProperty ("--gridTemplateRows", this.gridTemplateRows )

  }

}
