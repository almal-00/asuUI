import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http'

import { Result } from '../entity/result';
import { ResultError } from '../entity/result-error'
import { environmentURL } from '../../environments/environmentURL';
import { environmentPATH } from '../../environments/environmentPATH';

@Injectable({
  providedIn: 'root'
})
export class MessageService {
    
    http : HttpClient = inject (HttpClient)
    //httpHeader : HttpHeaders = inject (HttpHeaders)
    
    mapMessage : Map<string,string> = new Map ()

    constructor() { }
    
    getMessage ( key        : string
               , ...args    : unknown[]
               ) : string | undefined {
        
        if  ( this.mapMessage.get ( key ) === undefined || this.mapMessage.get ( key ) === "" )  {
            // console.log ( "MessageService.getMessage: key = " + key + " undefined")
            this.mapMessage.set ( key, '' )
            this.http.post<Result> ( environmentURL.asumessage + environmentPATH.getMessage
                                   , JSON.stringify ( { "property" : key
                                                      , "acceptLanguage" : navigator.language + ";q=1.0"
                                                      , "argList" : args
                                                      }
                                                    )
                                   , { headers: new HttpHeaders().set('Content-Type', 'application/json; charset=UTF-8') }
                                   )
                     .subscribe ( res => {
                                            // console.log ( "MessageService.getMessage: key = " + key + "; res = " + JSON.stringify(res) )
                                            if  ( res.errorList.length === 0 )  {
                                                for ( let i = 0; i < res.objectList.length; i++ )  this.mapMessage.set ( key, res.objectList[i] )
                                            }
                                            else  {
                                                // console.log ( "MessageService.getMessage: error for key = " + key )
                                                for ( let i = 0; i < res.errorList.length; i++ )  this.mapMessage.set ( key, res.errorList[i].getMessage() )
                                                console.log ( res.errorList.map ( function(o: any) {
                                                                                                        return new ResultError ( o.message, o.argList )
                                                                                                    }
                                                                                 )
                                                            )                               
                                            }
                                        }                                
                               )
                                   
        }
        else {
            // console.log ( "MessageService.getMessage: key = " + key + " defined, value = " + this.mapMessage.get(key) )
        }
        return this.mapMessage.get(key);
    }
    
}
