import { AsyncPipe } from '@angular/common'
import { ChangeDetectionStrategy, Component } from '@angular/core'
import { MatTabChangeEvent, MatTabsModule } from '@angular/material/tabs'
import { MessagePipe } from '../../pipe/message-pipe'
import { ComponentsFoundProd } from './components-found-prod/components-found-prod'
import { ComponentsFoundProdExt } from './components-found-prod-ext/components-found-prod-ext'
import { ComponentsFoundConstr } from './components-found-constr/components-found-constr'

@Component({
  selector: 'asu-components-found',
  imports: [MatTabsModule,AsyncPipe,MessagePipe,ComponentsFoundProd,ComponentsFoundProdExt,ComponentsFoundConstr],
  templateUrl: './components-found.html',
  styleUrl: './components-found.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ComponentsFound {

  selectedTabChange(event: MatTabChangeEvent) {
    // alert ( event )
  }

  selectedIndexChange ( index : number )  {
    // alert ( index ) 
  }

}
