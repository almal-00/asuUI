import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { AsuStockType } from '../entity/asu-stock-type';
import { catchError, map, Observable, of } from 'rxjs';
import { Result } from '../entity/result';
import { environmentURL } from '../../environments/environmentURL';
import { environmentPATH } from '../../environments/environmentPATH';

@Injectable({
  providedIn: 'root',
})
export class StockTypeService {

  private  readonly http = inject ( HttpClient )

  public  getList () : Observable<AsuStockType []> {
    return this.http.get<Result> ( environmentURL.asuweb + environmentPATH.stockTypeList,
                                  { headers: new HttpHeaders().set('Content-Type', 'application/json; charset=UTF-8') }
                                 )
    .pipe (
      map ( result => {
          if  ( result.errorList.length == 0 )  {
            return result.objectList
          }
          else {
            return result.errorList.map ( error => new AsuStockType ( 0, 0, "" ) )
          }
      }),
      catchError ( (error: HttpErrorResponse) => {
        return of([ new AsuStockType ( 0, 0, `Error: ${JSON.stringify(error)}`)  ])
      })
    )
  }
}
