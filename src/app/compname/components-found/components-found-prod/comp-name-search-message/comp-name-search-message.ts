import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MessagePipe } from '../../../../pipe/message-pipe';

@Component({
  selector: 'asu-comp-name-search-message',
  imports: [AsyncPipe,MessagePipe],
  templateUrl: './comp-name-search-message.html',
  styleUrl: './comp-name-search-message.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CompNameSearchMessage {

}
