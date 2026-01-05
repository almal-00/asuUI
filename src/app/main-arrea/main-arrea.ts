import { Component, inject, OnInit } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';

@Component({
  selector: 'asu-main-arrea',
  imports: [RouterOutlet],
  templateUrl: './main-arrea.html',
  styleUrl: './main-arrea.css',
})
export class MainArrea implements OnInit {

  router = inject(Router)

  ngOnInit(): void {

    this.router.navigate(['home'], {
      onSameUrlNavigation: 'reload'
      , replaceUrl: true
    })

  }

}
