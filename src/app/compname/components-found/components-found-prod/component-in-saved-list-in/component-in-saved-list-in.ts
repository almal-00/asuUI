import { Component, inject } from '@angular/core';
import { MessagePipe } from '../../../../pipe/message-pipe';
import { AsyncPipe } from '@angular/common';
import { CompNameFoundFormService } from '../../../../service/comp-name-found-form-service';
import { AggregateService } from '../../../../service/aggregate-service';
import { Auth } from '../../../../auth/auth';

@Component({
  selector: 'asu-component-in-saved-list-in',
  imports: [MessagePipe, AsyncPipe],
  templateUrl: './component-in-saved-list-in.html',
  styleUrl: './component-in-saved-list-in.css',
})
export class ComponentInSavedListIn {

    private auth = inject ( Auth )
    private compNameFoundFormService = inject ( CompNameFoundFormService )
    private aggregateService = inject ( AggregateService )  

    compNamesInSavedListsData$ = this.aggregateService.getCompNameInSavedListList ( this.compNameFoundFormService.getSelectedIDList(), parseInt(this.auth.getUserID()) )

}
