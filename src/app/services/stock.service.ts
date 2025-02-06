import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http'

@Injectable({
  providedIn: 'root'
})
export class StockService {
    
    http : HttpClient = inject (HttpClient)

    constructor() { }
    
    getList<Result>() {
        return this.http.get<Result> ( "https://alex.asudev.korundm.local/asuWEBquarkus/stock/list" )
    }
    
}
