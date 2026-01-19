import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Auth } from '../auth/auth';
import { environmentURL } from '../../environments/environmentURL';
import { environmentPATH } from '../../environments/environmentPATH';
import { catchError, map, Observable, of } from 'rxjs';
import { Result } from '../entity/result';
import { AsuSavedList } from '../entity/asu-saved-list';

@Injectable({
  providedIn: 'root',
})
export class SavedListService {

  private  readonly http = inject ( HttpClient )

  asuSavedListDefault = new AsuSavedList (0, "","",0,0,0,[],[],[],[],[],false,false)

  public  readonly savedListCompNameDataSignal = signal<AsuSavedList []> ( [] )
  
  getComponentList ( userID : number )  : Observable<AsuSavedList []>  {
    return this.http.get<Result> ( environmentURL.asuweb + environmentPATH.savedListComponentList.replaceAll(/{userID}/gi, "" + userID ) )
    .pipe (
      map ( result => {
          if  ( result.errorList.length == 0 )  {
            return result.objectList
          }
          else {
            return result.errorList.map ( error => {
                let r = Object.assign({}, this.asuSavedListDefault)
                r.name = error.getMessage()
                return r
            } )
          }
      }),
      catchError ( (error: HttpErrorResponse) => {
        let r = Object.assign({}, this.asuSavedListDefault)
        r.name = `${JSON.stringify(error.error)}`
        return of([ r ])        
      })
    )
  }

  getModuleList ( userID : number)  : Observable<AsuSavedList []>  {
    return this.http.get<Result> ( environmentURL.asusl + environmentPATH.slGetModuleList.replaceAll(/{userID}/gi, "" + userID ) )
    .pipe (
      map ( result => {
          if  ( result.errorList.length == 0 )  {
            return result.objectList
          }
          else {
            return result.errorList.map ( error => {
                let r = Object.assign({}, this.asuSavedListDefault)
                r.name = error.getMessage()
                return r
            } )
          }
      }),
      catchError ( (error: HttpErrorResponse) => {
        let r = Object.assign({}, this.asuSavedListDefault)
        r.name = `${JSON.stringify(error.error)}`
        return of([ r ])        
      })
    )
  }
  
  reload ( userID : number ) : void {
    this.getComponentList(userID)
    .subscribe ( list => {
      this.savedListCompNameDataSignal.set(list)
      //console.log ( "AggregateService.reload: signal has been changed!" )     
     })
  }

}
