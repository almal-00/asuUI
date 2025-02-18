import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http'

import { environmentURL  } from '../../environments/environmentURL';
import { environmentPATH } from '../../environments/environmentPATH';

@Injectable({
  providedIn: 'root'
})
export class ProdSiteService {
    
    http : HttpClient = inject (HttpClient)

    constructor() { }
    
    getList<Result>() {
        return this.http.get<Result> ( environmentURL.asuweb + environmentPATH.prodSiteList )
    }
}
