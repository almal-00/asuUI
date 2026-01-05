import { Component, inject } from '@angular/core';
import { OkeiService } from '../service/okei-service';
import { AsyncPipe } from '@angular/common';
import { MessagePipe } from '../pipe/message-pipe';

@Component({
  selector: 'asu-okei-list',
  imports: [AsyncPipe, MessagePipe],
  templateUrl: './okei-list.html',
  styleUrl: './okei-list.css',
})
export class OkeiList {

  okeiService = inject ( OkeiService )
  okeiListData$ = this.okeiService.getList()

}
