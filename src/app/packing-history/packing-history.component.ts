import { Component } from '@angular/core'
import { ActivatedRoute} from "@angular/router"
import {Subscription} from "rxjs"

@Component({
  selector: 'app-packing-history',
  standalone: true,
  imports: [],
  templateUrl: './packing-history.component.html',
  styleUrl: './packing-history.component.css'
})
export class PackingHistoryComponent {
    
    moduleID: string | undefined
    private subscription: Subscription
    
    constructor ( private activateRoute: ActivatedRoute )  {
        this.subscription = activateRoute.params.subscribe(params=>this.moduleID=params["moduleID"]);
    }

}
