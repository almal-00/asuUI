import { Inject, Injectable, inject }           from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams }  from '@angular/common/http'
import { Observable, tap }                      from 'rxjs';

import { Result }           from '../entity/result';
import { environmentURL }   from '../../environments/environmentURL';
import { environmentPATH }  from '../../environments/environmentPATH';

@Injectable({
  providedIn: 'root'
})
export class SavedListService {
    
    http : HttpClient = inject (HttpClient)

    constructor() { }

    getComponentList<Result> ( userID : number)  {
        return this.http.get<Result> ( environmentURL.asuweb + environmentPATH.savedListComponentList.replaceAll(/{userID}/gi, "" + userID ) )
    }

    getModuleList<Result> ( userID : number)  {
        return this.http.get<Result> ( environmentURL.asusl + environmentPATH.slGetModuleList.replaceAll(/{userID}/gi, "" + userID ) )
    }

}
