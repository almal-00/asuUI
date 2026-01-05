import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ProdSiteService } from '../service/prod-site-service';
import { MessagePipe } from '../pipe/message-pipe';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'asu-prod-site-list',
  imports: [MessagePipe,AsyncPipe],
  templateUrl: './prod-site-list.html',
  styleUrl: './prod-site-list.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProdSiteList {

  prodSiteListService = inject ( ProdSiteService )
  prodSiteListData$ = this.prodSiteListService.getList()

}
