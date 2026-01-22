import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { environmentURL } from '../../environments/environmentURL';
import { environmentPATH } from '../../environments/environmentPATH';
import { catchError, map, Observable, of, tap } from 'rxjs';
import { AsuCompName } from '../entity/asu-comp-name';
import { Result } from '../entity/result';
import { AsuCompNameSearchCondition } from '../entity/asu-comp-name-search-condition';
import { AsuCompNameDisplay } from '../entity/asu-comp-name-display';
import { Auth } from '../auth/auth';
import { AsuCompNameInSavedList } from '../entity/asu-comp-name-in-saved-list';
import { AsuSavedList } from '../entity/asu-saved-list';

@Injectable({
  providedIn: 'root',
})
export class AggregateService {

  private  readonly http = inject ( HttpClient )
  private  readonly auth = inject ( Auth )

  private  asuCompNameSearchConditionDefault = new AsuCompNameSearchCondition([], "", "", "", false, "", [], [], false, false, false, false, false, false, false, false, false, 0, 0, false, 0, false, false, [], [] )
  private asuCompNameDisplayDefault = new AsuCompNameDisplay (
      "", "", 0, 0, false, "", "", "", "", 0, "", 0, "", "", 0, "", 0, "", "", [], [], 0, 0,
      false, false, false, false, false, false, 0, 0, 0, 0, "", "", "", [], "", 0, 0, 0, 0,
      "", "", 0, 0, false, 0
  )
  private asuCompNameInSavedListDefault = new AsuCompNameInSavedList ( 
    new AsuCompName(0,"","",0,"",0,"","",0,"",0,"","",[],[],0,0,false,false,false,false,false,false,0,0,0,0,"","","",[],"",0,0,0,0,"","",0,0,false,0)
  , new AsuSavedList(0,"","",0,0,0,[],[],[],[],[],false,false)
  )

  public  readonly foundCompNamesDataSignal = signal<AsuCompNameDisplay []> ( [] )
  public  readonly foundCompNamesSizeDataSignal = computed ( () => this.foundCompNamesDataSignal().filter( asuCompNameDisplay => asuCompNameDisplay.className !== "asuGrpComp").length )
  
  constructor ()  {
    this.reload(parseInt(this.auth.getUserID()))
  }

  getComponentSearchCondition( userID : number) : Observable<AsuCompNameSearchCondition> {
    return this.http.get<Result> ( environmentURL.asuaggregate + environmentPATH.aggregateGetComponentSearchCondition.replaceAll(/{userID}/gi, "" + userID ) )
    .pipe (
      map ( result => {
          if  ( result.errorList.length == 0 )  {
            // console.log ( "AggregateService.getComponentSearchCondition: object = " + JSON.stringify(result.objectList[0]))
            return result.objectList[0]
          }
          else {
            return result.errorList.map ( error => {
              // console.log ( "AggregateService.getComponentSearchCondition: esult.errorList = " + JSON.stringify(error))
              let copy = Object.assign({}, this.asuCompNameSearchConditionDefault)
              copy.value = error.getMessage() 
              return copy
            } )
          }
      }),
      catchError ( (error: HttpErrorResponse) => {
        let copy = Object.assign({}, this.asuCompNameSearchConditionDefault)
        copy.value = `${JSON.stringify(error.error)}` 
        return of(copy)        
      })
    )
    }


  getFoundComponentList( userID : number ) : Observable<AsuCompNameDisplay []> {
    // console.log ( "AggregateService.getFoundComponentList is called !" )
    return this.http.get<Result> ( environmentURL.asuaggregate + environmentPATH.aggregateGetComponentFoundList.replaceAll(/{userID}/gi, "" + userID ) )
    .pipe (
      // tap ( result => { console.log ( "AggregateService.getFoundComponentList: result = " + JSON.stringify(result) ) } ),
      map ( result => {
          if  ( result.errorList.length == 0 )  {
            return result.objectList
          }
          else {
            return result.errorList.map ( error => {
                let r = Object.assign({}, this.asuCompNameDisplayDefault)
                r.asuName = error.getMessage()
                return r
            } )
          }
      }),
      catchError ( (error: HttpErrorResponse) => {
        let r = Object.assign({}, this.asuCompNameDisplayDefault)
        r.asuName = `${JSON.stringify(error.error)}`
        return of([ r ])        
      })
    )
  }
  
  searchCompName ( userID                     : number
                 , asuCompNameSearchCondition : AsuCompNameSearchCondition
                 ) : Observable<AsuCompNameDisplay []> {

    // console.log ( "AggregateService.searchCompName: asuCompNameSearchCondition = " + JSON.stringify( asuCompNameSearchCondition) )
        
    return  this.http.post<Result> ( environmentURL.asuaggregate + environmentPATH.aggregateGetComponentSearch.replaceAll(/{userID}/gi, "" + userID )
                                   , JSON.stringify( asuCompNameSearchCondition )
                                   , { headers: new HttpHeaders().set('Content-Type', 'application/json; charset=UTF-8') }
                                   )
    .pipe (
      map ( result => {
          if  ( result.errorList.length == 0 )  {
            return result.objectList
          }
          else {
            return result.errorList.map ( error => {
                let r = Object.assign({}, this.asuCompNameDisplayDefault)
                r.asuName = error.getMessage()
                return r
            } )
          }
      }),
      catchError ( (error: HttpErrorResponse) => {
        let r = Object.assign({}, this.asuCompNameDisplayDefault)
        r.asuName = `${JSON.stringify(error.error)}`
        return of([ r ])        
      })
    )
  }

  foundCompNameClearSelected ( userID         : number
                             , compNameIDList : number[]
                             ) : Observable<AsuCompNameDisplay []> {

    return  this.http.post<Result> ( environmentURL.asuaggregate + environmentPATH.aggregateGetComponentFoundClearSelected.replaceAll(/{userID}/gi, "" + userID )
                                       , JSON.stringify( compNameIDList )
                                       , { headers: new HttpHeaders().set('Content-Type', 'application/json; charset=UTF-8') }
                                       )
    .pipe (
      map ( result => {
          if  ( result.errorList.length == 0 )  {
            return result.objectList
          }
          else {
            return result.errorList.map ( error => {
                let r = Object.assign({}, this.asuCompNameDisplayDefault)
                r.asuName = error.getMessage()
                return r
            } )
          }
      }),
      catchError ( (error: HttpErrorResponse) => {
        let r = Object.assign({}, this.asuCompNameDisplayDefault)
        r.asuName = `${JSON.stringify(error.error)}`
        return of([ r ])        
      })
    )                               
  }

  foundCompNameClearNotSelected ( userID         : number
                                , compNameIDList : number[]
                                ) : Observable<AsuCompNameDisplay []> {
    return  this.http.post<Result> ( environmentURL.asuaggregate + environmentPATH.aggregateGetComponentFoundClearNotSelected.replaceAll(/{userID}/gi, "" + userID )
          , JSON.stringify( compNameIDList )
          , { headers: new HttpHeaders().set('Content-Type', 'application/json; charset=UTF-8') }
          )
    .pipe (
      map ( result => {
          if  ( result.errorList.length == 0 )  {
            return result.objectList
          }
          else {
            return result.errorList.map ( error => {
                let r = Object.assign({}, this.asuCompNameDisplayDefault)
                r.asuName = error.getMessage()
                return r
            } )
          }
      }),
      catchError ( (error: HttpErrorResponse) => {
        let r = Object.assign({}, this.asuCompNameDisplayDefault)
        r.asuName = `${JSON.stringify(error.error)}`
        return of([ r ])        
      })
    )   
  }

  reload ( userID : number ) : void {
    this.getFoundComponentList(userID)
    .subscribe ( list => {
      this.foundCompNamesDataSignal.set(list)
      //console.log ( "AggregateService.reload: signal has been changed!" )     
     })
  }

  getCompNameInSavedListList ( compNameIDList : number[], userID : number )  : Observable<AsuCompNameInSavedList []> {

    // alert ( "compNameIDList = " + JSON.stringify(compNameIDList) )
    return this.http.post<Result> ( environmentURL.asuaggregate + environmentPATH.aggregateGetCompNamesInSavedListsList.replaceAll(/{userID}/gi, "" + userID )
                                  , JSON.stringify( compNameIDList )
                                  , { headers: new HttpHeaders().set('Content-Type', 'application/json; charset=UTF-8') }                                  
                                  )
    .pipe (
      // tap ( result => { console.log ( "AggregateService.getFoundComponentList: result = " + JSON.stringify(result) ) } ),
      map ( result => {
          if  ( result.errorList.length == 0 )  {
            return result.objectList
          }
          else {
            return result.errorList.map ( error => {
                let r = Object.assign({}, this.asuCompNameInSavedListDefault)
                r.compName.name = error.getMessage()
                return r
            } )
          }
      }),
      catchError ( (error: HttpErrorResponse) => {
        let r = Object.assign({}, this.asuCompNameInSavedListDefault)
        r.compName.name = `${JSON.stringify(error.error)}`
        return of([ r ])        
      })
    )
  }

}
