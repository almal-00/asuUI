import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { AsuUser } from '../entity/asu-user';
import { environmentURL } from '../../environments/environmentURL';
import { environmentPATH } from '../../environments/environmentPATH';
import { Result } from '../entity/result';

@Injectable({
  providedIn: 'root',
})
export class User {

  http = inject (HttpClient)

  loadUser( userID : string ) : Observable<AsuUser> {
        let urlstring = environmentURL.asuweb + environmentPATH.loadUser.replaceAll(/{userID}/gi, userID )
        return this.http.get<Result> ( urlstring ).pipe(
          map ( result => {
            //console.log ( "map: " + JSON.stringify(result) )
            if  ( result.errorList.length == 0 )  {
                return result.objectList[0]
            }
            else {
              return result.errorList.map ( error => error.getMessage() )
            }
          })
        )
    }
  
}
