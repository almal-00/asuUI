import { Inject, Injectable, inject } from '@angular/core'
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http'
import { Observable, tap } from 'rxjs';

import { Result }               from '../entity/result';
import { environmentURL }       from '../../environments/environmentURL';
import { environmentPATH }      from '../../environments/environmentPATH';
import { AsuModule }            from '../entity/asu-module';
import { AsuModuleDisplay }     from '../entity/asu-module-display';

@Injectable({
  providedIn: 'root'
})
export class AggregateService {

    http : HttpClient = inject (HttpClient)

    constructor() { }
    
    getFoundComponentList<Result>( userID : number) {
        return this.http.get<Result> ( environmentURL.asuaggregate + environmentPATH.aggregateGetComponentFoundList.replaceAll(/{userID}/gi, "" + userID ) )
    }
    
    getFoundModuleList<Result>( userID : number) {
        return this.http.get<Result> ( environmentURL.asuaggregate + environmentPATH.aggregateGetModuleFoundList.replaceAll(/{userID}/gi, "" + userID ) )
    }
}
