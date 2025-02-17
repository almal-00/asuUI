import { inject } from '@angular/core';
import { HttpInterceptorFn, HttpRequest, HttpHandlerFn, HttpEvent } from '@angular/common/http';
import { Observable, tap, catchError, throwError, switchMap, BehaviorSubject, filter } from 'rxjs';
import { AuthService } from './auth.service';

let isRefreshing$ = new BehaviorSubject<boolean>(false)

export const authTokenInterceptor: HttpInterceptorFn = (req: HttpRequest<any>, next : HttpHandlerFn) => {
    
    const authService : AuthService = inject (AuthService)
    const token : string | null = authService.token
    
    if  ( ! token ) return next(req)
    
    if  ( isRefreshing$.value )  {
        return refreshAndProceed ( authService, req, next )  
    }
    
    //alert ( `Bearer ${token}` )
    
    return next ( addToken(req,token) ).pipe ( catchError ( err => {
                                                                    switch ( err.status ) {
                                                                        case 302:
                                                                            return refreshAndProceed ( authService, req, next )
                                                                        case 401:
                                                                            return refreshAndProceed ( authService, req, next )
                                                                    }
                                                                    
                                                                    return throwError(err);
                                                                 }
                                                       )
                                            )
}

const refreshAndProceed = ( authService : AuthService
                        , req         : HttpRequest<any>
                        , next        : HttpHandlerFn
                        ) => {
    if  ( ! isRefreshing$.value )  {
        isRefreshing$.next(true)
        return authService.refreshAuthToken()
                          .pipe (
                                    switchMap ( res => {
                                                        
                                                        return next(addToken(req,res.access_token))
                                                                .pipe(
                                                                        tap ( () => {
                                                                                        isRefreshing$.next(false)
                                                                                    }
                                                                            )
                                                                     )
                                                       }
                                              )
                               )
    }
    
    if  ( req.url.includes('refresh') )  return next ( addToken ( req, authService.token! ) )
    
    return  isRefreshing$.pipe (
                                filter ( isRefreshing => ! isRefreshing )
                              , switchMap ( res => {
                                                    return next ( addToken ( req, authService.token! ) )
                                                   }
                                          )
                              )
    //return  next ( addToken ( req, authService.token! ) )
}

const addToken = ( req : HttpRequest<any>, token : string ) => {
    return req.clone (
                        { setHeaders : {
                                          "Authorization" : `Bearer ${token}`
                                       }
                        }
                    );
}

export function loggingInterceptor ( req: HttpRequest<unknown>
                                , next: HttpHandlerFn
                                ) : Observable<HttpEvent<unknown>> {
                                    
    console.log(req.url);
    return next(req);
}


    
