import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, map, Observable, of } from 'rxjs';
import { AsuStock } from '../entity/asu-stock';
import { Result } from '../entity/result';
import { environmentURL } from '../../environments/environmentURL';
import { environmentPATH } from '../../environments/environmentPATH';

@Injectable({
  providedIn: 'root',
})
export class StockService {

  private  readonly http = inject ( HttpClient )

  public  getList () : Observable<AsuStock []> {
    return this.http.get<Result> ( environmentURL.asuweb + environmentPATH.stockList,
                                  { headers: new HttpHeaders().set('Content-Type', 'application/json; charset=UTF-8') }
                                 )
    .pipe (
      map ( result => {
          if  ( result.errorList.length == 0 )  {
            return result.objectList
          }
          else {
            return result.errorList.map ( error => new AsuStock ( 0, "", "", error.getMessage(), "","" ) )
          }
      }),
      catchError ( (error: HttpErrorResponse) => {
        return of([ new AsuStock ( 0, "", "", `Error: ${JSON.stringify(error)}`, "","" )  ])
      })
    )
  }
  
}
