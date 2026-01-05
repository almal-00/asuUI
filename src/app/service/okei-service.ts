import { inject, Injectable, signal } from '@angular/core';
import { AsuOkei } from '../entity/asu-okei';
import { catchError, map, Observable, of } from 'rxjs';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { environmentURL } from '../../environments/environmentURL';
import { environmentPATH } from '../../environments/environmentPATH';
import { Result } from '../entity/result';

@Injectable({
  providedIn: 'root',
})
export class OkeiService {

  private  readonly http = inject ( HttpClient )

  public  getList () : Observable<AsuOkei []> {
    return this.http.get<Result> ( environmentURL.asuweb + environmentPATH.okeiList,
                                  { headers: new HttpHeaders().set('Content-Type', 'application/json; charset=UTF-8') }
                                 )
    .pipe (
      map ( result => {
          if  ( result.errorList.length == 0 )  {
            return result.objectList
          }
          else {
            return result.errorList.map ( error => new AsuOkei ( 0, "", 0, error.getMessage(), "","","","" ) )
          }
      }),
      catchError ( (error: HttpErrorResponse) => {
        return of([ new AsuOkei ( 0, "", 0, `Error: ${JSON.stringify(error)}`, "","","","" )  ])
      })
    )
  }
  
}
