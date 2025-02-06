import { Inject, Injectable, inject } from '@angular/core'
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http'
import { Observable, tap } from 'rxjs';
import { Result } from '../entity/result';


@Injectable({
  providedIn: 'root'
})
export class OkeiService {

    http : HttpClient = inject (HttpClient)
       
    constructor() { 
         
    }
  
    getList<Result>() {
        return this.http.get<Result> ( "https://alex.asudev.korundm.local/asuWEBquarkus/okei/list" )
    }
}
