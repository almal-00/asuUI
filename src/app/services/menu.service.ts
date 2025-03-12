import { Inject, Injectable, inject } from '@angular/core'
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http'
import { Observable, tap } from 'rxjs';

import { Result } from '../entity/result';
import { environmentURL } from '../../environments/environmentURL';
import { environmentPATH } from '../../environments/environmentPATH';

@Injectable({
  providedIn: 'root'
})
export class MenuService {
    
    http : HttpClient = inject (HttpClient)

    constructor() { }
    
    getRootMenu<Result>( userID : number) {
        return this.http.get<Result> ( environmentURL.asumenu + environmentPATH.rootMenu.replaceAll(/{userID}/gi, "" + userID ) )
    }
}
