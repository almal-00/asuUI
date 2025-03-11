import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http'

import { environmentURL  } from '../../environments/environmentURL';
import { environmentPATH } from '../../environments/environmentPATH';

@Injectable({
  providedIn: 'root'
})
export class UserService {
    
    http : HttpClient = inject (HttpClient)

    constructor() { }
    
    getList<Result>( username : string ) {
        let urlstring = environmentURL.asuweb + environmentPATH.userName.replaceAll(/{username}/gi, username )
        return this.http.get<Result> ( urlstring )
    }
    
}
