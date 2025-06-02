import { inject } from '@angular/core';
import { HttpInterceptorFn, HttpRequest, HttpHandlerFn, HttpEvent } from '@angular/common/http';
import { Observable, tap, catchError, throwError, switchMap } from 'rxjs';
import { AuthService } from './auth.service';

let isRefreshing = false

export const authTokenInterceptor: HttpInterceptorFn = (req: HttpRequest<any>, next : HttpHandlerFn) => {
    
    const authService : AuthService = inject (AuthService)
    const token : string | null = authService.token
    
    if  ( ! token ) return next(req)
    
    if  ( isRefreshing )  {
        return refreshAndProceed ( authService, req, next )  
    }
    
    // console.log ( `isRefreshing = ` + isRefreshing )
    //alert ( `Bearer ${token}` )
    
    return next ( addToken(req,token) ).pipe ( catchError ( err => {
                                                                    //console.log ( `err.status = ` + err.status )
                                                                    switch ( err.status ) {
                                                                        case 302:
                                                                            return refreshAndProceed ( authService, req, next )
                                                                        case 401:
                                                                            //console.log ( `call refreshAndProceed` )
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
    //console.log ( `refreshAndProceed: isRefreshing = ` + isRefreshing )
    if  ( ! isRefreshing )  {
        isRefreshing = true                  
        return authService.refreshAuthToken()
                          .pipe (
                                    switchMap ( res => {
                                                        //console.log ( "refreshAndProceed: refreshAuthToken res = " + res )
                                                        isRefreshing = false
                                                        return next(addToken(req,res.access_token))
                                                       }
                                              )
                               )
    }
    return  next ( addToken ( req, authService.token! ) )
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
                                    
    //console.log(req.url);
    return next(req);
}


    
