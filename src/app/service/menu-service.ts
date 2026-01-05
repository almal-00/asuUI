import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environmentURL } from '../../environments/environmentURL';
import { environmentPATH } from '../../environments/environmentPATH';
import { map, Observable } from 'rxjs';
import { MenuNode, MenuNodeType } from '../entity/menuNode';
import { Result } from '../entity/result';

@Injectable({
  providedIn: 'root',
})
export class MenuService {

  http = inject(HttpClient)

  getRootMenu(userID: number) : Observable<MenuNode>{
    return this.http.get<Result>(environmentURL.asumenu + environmentPATH.rootMenu.replaceAll(/{userID}/gi, "" + userID))
      .pipe (
        map ( result => {
          if  ( result.errorList.length === 0 )  {
            return result.objectList[0]
          }
          else  {
            let s = result.errorList.map ( error => error.getMessage()).join(",")
            return new MenuNode ( 0, s, new MenuNodeType(0,0,""), 0, 0, "", "", [] )
          }
        })
      )
  }


}
