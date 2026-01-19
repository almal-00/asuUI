import { Component } from '@angular/core';
import { MessagePipe } from '../../../../pipe/message-pipe';
import { AsyncPipe, NgIf } from '@angular/common';

@Component({
  selector: 'asu-component-in-saved-list-in',
  imports: [MessagePipe,AsyncPipe,NgIf],
  templateUrl: './component-in-saved-list-in.html',
  styleUrl: './component-in-saved-list-in.css',
})
export class ComponentInSavedListIn {

  entityInSavedListInHeadCompName = ["entityInSavedListIn.head.compName"]

}
