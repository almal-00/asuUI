import { Component } from '@angular/core';
import { MessagePipe } from '../pipe/message-pipe';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'asu-not-found',
  imports: [MessagePipe,AsyncPipe],
  templateUrl: './not-found.html',
  styleUrl: './not-found.css',
})
export class NotFound {

}
