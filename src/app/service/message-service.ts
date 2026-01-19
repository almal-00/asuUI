import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, map, Observable, of } from 'rxjs';
import { Result } from '../entity/result';
import { environmentURL } from '../../environments/environmentURL';
import { environmentPATH } from '../../environments/environmentPATH';

@Injectable({
  providedIn: 'root',
})
export class MessageService {

  http : HttpClient = inject (HttpClient)

  getMessage ( key  : string,
               args? : string[]
             ) : Observable<string []> {
    return this.http.post<Result> ( environmentURL.asumessage + environmentPATH.getMessage,
                                  JSON.stringify ( { "property" : key
                                                   , "acceptLanguage" : navigator.language + ";q=1.0"
                                                   , "argList" : args
                                                   }
                                                 ),
                                  { headers: new HttpHeaders().set('Content-Type', 'application/json; charset=UTF-8') }
                                  )
                                   .pipe ( 
                                      map ( result => {
                                        //console.log ( "map: " + JSON.stringify(result) )
                                        if  ( result.errorList.length == 0 )  {
                                            return result.objectList
                                        }
                                        else {
                                          return result.errorList.map ( error => error.getMessage() )
                                        }
                                      }),
                                      catchError ( (error: HttpErrorResponse) => {
                                        return of([`Error: ${JSON.stringify(error)}`])
                                      })
                                  
                                  )
  }
  
}
