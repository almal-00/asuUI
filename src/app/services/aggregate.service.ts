import { Inject, Injectable, inject } from '@angular/core'
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http'
import { Observable, tap } from 'rxjs';

import { Result }               from '../entity/result';
import { environmentURL }       from '../../environments/environmentURL';
import { environmentPATH }      from '../../environments/environmentPATH';
import { AsuModule }            from '../entity/asu-module';
import { AsuModuleDisplay }     from '../entity/asu-module-display';
import { AsuCompNameSearchCondition }   from '../entity/asu-comp-name-search-condition';

@Injectable({
  providedIn: 'root'
})
export class AggregateService {

    http : HttpClient = inject (HttpClient)

    constructor() { }
    
    getComponentSearchCondition<Result>( userID : number) {
        return this.http.get<Result> ( environmentURL.asuaggregate + environmentPATH.aggregateGetComponentSearchCondition.replaceAll(/{userID}/gi, "" + userID ) )
    }
    
    searchCompName ( userID                     : number
                    , asuCompNameSearchCondition : AsuCompNameSearchCondition
                    )  {

        // alert ( JSON.stringify( asuCompNameSearchCondition) )
        
        return  this.http.post<Result> ( environmentURL.asuaggregate + environmentPATH.aggregateGetComponentSearch.replaceAll(/{userID}/gi, "" + userID )
                                       , JSON.stringify( asuCompNameSearchCondition )
                                       , { headers: new HttpHeaders().set('Content-Type', 'application/json; charset=UTF-8') }
                                       )
                                   
    }
    
    foundCompNameClearSelected ( userID         : number
                              , compNameIDList : number[]
                              )  {

        // alert ( JSON.stringify( asuCompNameSearchCondition) )
        
        return  this.http.post<Result> ( environmentURL.asuaggregate + environmentPATH.aggregateGetComponentFoundClearSelected.replaceAll(/{userID}/gi, "" + userID )
                                       , JSON.stringify( compNameIDList )
                                       , { headers: new HttpHeaders().set('Content-Type', 'application/json; charset=UTF-8') }
                                       )
                                   
    }
    
    foundCompNameClearNotSelected ( userID         : number
                                 , compNameIDList : number[]
                                 )  {

        // alert ( JSON.stringify( asuCompNameSearchCondition) )
        
        return  this.http.post<Result> ( environmentURL.asuaggregate + environmentPATH.aggregateGetComponentFoundClearNotSelected.replaceAll(/{userID}/gi, "" + userID )
                                       , JSON.stringify( compNameIDList )
                                       , { headers: new HttpHeaders().set('Content-Type', 'application/json; charset=UTF-8') }
                                       )
                                   
    }
    
    getFoundComponentList<Result>( userID : number) {
        return this.http.get<Result> ( environmentURL.asuaggregate + environmentPATH.aggregateGetComponentFoundList.replaceAll(/{userID}/gi, "" + userID ) )
    }
    
    getFoundModuleList<Result>( userID : number) {
        return this.http.get<Result> ( environmentURL.asuaggregate + environmentPATH.aggregateGetModuleFoundList.replaceAll(/{userID}/gi, "" + userID ) )
    }
}
