import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { AsuUser } from '../entity/asu-user';
import { environmentURL } from '../../environments/environmentURL';
import { environmentPATH } from '../../environments/environmentPATH';
import { Result } from '../entity/result';

@Injectable({
  providedIn: 'root',
})
export class UserService {

  http = inject (HttpClient)

  loadUser( userID : string ) : Observable<AsuUser> {
        let urlstring = environmentURL.asuweb + environmentPATH.loadUser.replaceAll(/{userID}/gi, userID )
        // console.log ( "UserService.loadUser urlstring = " + urlstring )
        return this.http.get<Result> ( urlstring
         ).pipe(
          map ( result => {
            // console.log ( "UserService.loadUser map: " + JSON.stringify(result) )
            if  ( result.errorList.length === 0 )  {
                if  ( result.objectList.length === 0 ) {
                  return new AsuUser ( 0, "unknown", "", false, "","","","",0,"unknown")
                }
                else {
                  return result.objectList.map ( o => new AsuUser ( o.id, o.username, o.samaccountname, o.valid, o.pass, o.firstname, o.surname, o.secondname, o.tcr, o.oficialName ) )[0]
                }
            }
            else {
              let s = result.errorList.map ( error => error.getMessage() ).join(",")
              return new AsuUser ( 0, s, "", false, "","","","",0,s)
            }
          })
        )
    }
  
}
