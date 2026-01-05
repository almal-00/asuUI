import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { AsuProdSite } from '../entity/asu-prod-site';
import { catchError, map, Observable, of } from 'rxjs';
import { Result } from '../entity/result';
import { environmentURL } from '../../environments/environmentURL';
import { environmentPATH } from '../../environments/environmentPATH';

@Injectable({
  providedIn: 'root',
})
export class ProdSiteService {

  private  readonly http = inject ( HttpClient )

  public  getList () : Observable<AsuProdSite []> {
    return this.http.get<Result> ( environmentURL.asuweb + environmentPATH.prodSiteList,
                                  { headers: new HttpHeaders().set('Content-Type', 'application/json; charset=UTF-8') }
                                 )
    .pipe (
      map ( result => {
          if  ( result.errorList.length == 0 )  {
            return result.objectList
          }
          else {
            return result.errorList.map ( error => new AsuProdSite ( 0, "", "", error.getMessage(), "","" ) )
          }
      }),
      catchError ( (error: HttpErrorResponse) => {
        return of([ new AsuProdSite ( 0, "", "", `Error: ${JSON.stringify(error)}`, "","" )  ])
      })
    )
  }
  
}
