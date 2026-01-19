import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, map, Observable, of } from 'rxjs';
import { AsuGrpComp } from '../entity/asu-grp-comp';
import { Result } from '../entity/result';
import { environmentURL } from '../../environments/environmentURL';
import { environmentPATH } from '../../environments/environmentPATH';

@Injectable({
  providedIn: 'root',
})
export class GrpCompService {

  private  readonly http = inject ( HttpClient )

  public  getList () : Observable<AsuGrpComp []> {
    return this.http.get<Result> ( environmentURL.asuweb + environmentPATH.grpCompList ,
                                  { headers: new HttpHeaders().set('Content-Type', 'application/json; charset=UTF-8') }
                                 )
    .pipe (
      map ( result => {
          if  ( result.errorList.length == 0 )  {
            return result.objectList
          }
          else {
            return result.errorList.map ( error => new AsuGrpComp ( 0, "", "", error.getMessage(), [] ) )
          }
      }),
      catchError ( (error: HttpErrorResponse) => {
        return of([ new AsuGrpComp ( 0, "", "", `${JSON.stringify(error.error)}`, [] )  ])
      })
    )
  }
  
}
