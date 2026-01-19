import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { AsuPlant } from '../entity/asu-plant';
import { catchError, map, Observable, of } from 'rxjs';
import { Result } from '../entity/result';

import { environmentURL } from '../../environments/environmentURL';
import { environmentPATH } from '../../environments/environmentPATH';

@Injectable({
  providedIn: 'root',
})
export class PlantService {

  private  readonly http = inject ( HttpClient )

  public  getList () : Observable<AsuPlant []> {
    return this.http.get<Result> ( environmentURL.asuweb + environmentPATH.plantList,
                                  { headers: new HttpHeaders().set('Content-Type', 'application/json; charset=UTF-8') }
                                 )
    .pipe (
      map ( result => {
          if  ( result.errorList.length == 0 )  {
            return result.objectList
          }
          else {
            return result.errorList.map ( error => new AsuPlant ( 0, "", "", error.getMessage() ) )
          }
      }),
      catchError ( (error: HttpErrorResponse) => {
        return of([ new AsuPlant ( 0, "", "", `${JSON.stringify(error.error)}` )  ])
      })
    )
  }
  
}
