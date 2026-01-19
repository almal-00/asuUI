import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, map, Observable, of, switchMap } from 'rxjs';
import { AsuStock } from '../entity/asu-stock';
import { Result } from '../entity/result';
import { environmentURL } from '../../environments/environmentURL';
import { environmentPATH } from '../../environments/environmentPATH';
import { ResultError } from '../entity/result-error';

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
            return result.errorList.map ( error => new AsuStock ( 0, "", "", error.getMessage(), "","", [], [], [] ) )
          }
      }),
      catchError ( (error: HttpErrorResponse) => {
        return of([ new AsuStock ( 0, "", "", `${JSON.stringify(error.error)}`, "","", [], [], [] )  ])
      })
    )
  }

  public read ( stockID : number ) : Observable<AsuStock> {
    return this.http.get<Result> ( environmentURL.asuweb + environmentPATH.stockList + "?stockIDList=" + stockID,
                                  { headers: new HttpHeaders().set('Content-Type', 'application/json; charset=UTF-8') }
                                 )
    .pipe (
      map ( result => {
          if  ( result.errorList.length == 0 )  {
            return result.objectList[0]
          }
          else {
            return result.errorList.map ( error => new AsuStock ( 0, "", "", error.getMessage(), "","", [], [], [] ) )[0]
          }
      }),
      catchError ( (error: HttpErrorResponse) => {
        return of ( new AsuStock ( 0, "", "", `${JSON.stringify(error.error)}`, "","", [], [], [] ) )
      })
    )
  }

  public createCheck ( stock : AsuStock )  : Observable<String []>  {

    // console.log ( "stockService.createCheck: stock = " + JSON.stringify(stock) )
    return this.http.post<Result> ( environmentURL.asuweb + environmentPATH.stockCreateCheck,
                                  JSON.stringify( stock ),
                                  { headers: new HttpHeaders().set('Content-Type', 'application/json; charset=UTF-8') }
                                  )
    .pipe (
      map ( result => {
        //console.log ( "stockService.createCheck: result.errorList.length = " + result.errorList.length )
        if  ( result.errorList.length == 0 )  {
          return result.objectList
        } 
        else {
          return result.errorList.map ( error => error.getMessage() )  
        }
      }),
      catchError ( (error: HttpErrorResponse) => {
        //console.log ( "stockService.createCheck: catchError error = " + JSON.stringify(error.error) )
        return of ( error.error.errorList )
      })       
    )
  }

  public create ( stock : AsuStock )  : Observable<any>  {

    // console.log ( "stockService.create: stock = " + JSON.stringify(stock) )
    return this.http.post<Result> ( environmentURL.asuweb + environmentPATH.stockCreate,
                                JSON.stringify( stock ),
                                { headers: new HttpHeaders().set('Content-Type', 'application/json; charset=UTF-8') }
                                )
    .pipe (
      map ( result => {
        //console.log ( "stockService.create: result.errorList.length = " + result.errorList.length )
        if  ( result.errorList.length == 0 )  {
          return result.objectList.map ( o => new AsuStock( o.id, o.code, o.fcode, o.name, o.nameHTML, o.codeAndName, o.stockTypeStockList, o.groupCompList, o.planMonthSubpartList ))
        } 
        else {
          return result.errorList.map ( error => error.getMessage() )  
        }
      }),
      catchError ( (error: HttpErrorResponse) => {
        //console.log ( "stockService.create: catchError error = " + JSON.stringify(error.error) )
        return of ( error.error.errorList )
      })       
    )
  }
    
  public delete ( stockID : number )  : Observable<any>  {
    return this.http.delete<Result> ( environmentURL.asuweb + environmentPATH.stockDelete.replace("{stockID}",""+stockID))
    .pipe (
      map ( result => {
        if  ( result.errorList.length == 0 )  {
          return result.objectList[0]
        }
        else {
          return result.errorList.map ( error => error.getMessage() )
        }
      }),
      catchError ( (error: HttpErrorResponse) => {
        //console.log ( "stockService.delete: catchError error = " + JSON.stringify(error.error) )
        return of (
           error.error.errorList.map ( (err : any) => new ResultError ( err.message, err.argList ) )
        )
      })   
    )
  }
}
