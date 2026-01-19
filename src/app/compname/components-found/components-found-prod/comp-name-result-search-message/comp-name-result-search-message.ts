import { AsyncPipe } from '@angular/common';
import { Component } from '@angular/core';
import { MessagePipe } from '../../../../pipe/message-pipe';

@Component({
  selector: 'asu-comp-name-result-search-message',
  imports: [AsyncPipe,MessagePipe],
  templateUrl: './comp-name-result-search-message.html',
  styleUrl: './comp-name-result-search-message.css',
})
export class CompNameResultSearchMessage {

}
