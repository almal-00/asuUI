import { HttpHandlerFn, HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { inject } from '@angular/core';
import { Auth } from './auth';
import { catchError, switchMap, throwError } from 'rxjs';

let isRefreshing = false

export const authTokenInterceptor: HttpInterceptorFn = (req: HttpRequest<any>, next: HttpHandlerFn) => {

  const authService = inject(Auth)
  const token: string | null = authService.getToken()

  if  ( ! token ) return next(req)

  if  ( isRefreshing )  {
      return refreshAndProceed ( authService, req, next )  
  }

  // console.log ( "authTokenInterceptor"
  //    + ": isRefreshing = " + isRefreshing
  //    + "; url = " + req.url
  //    + "; token = " + token
  //  )

  // 
  // req = req.clone( {
  //   setHeaders : {
  //     "Authorization": `Bearer ${token}`
  //   }
  // })

  // return next ( req )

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

const refreshAndProceed = (authService: Auth
  , req: HttpRequest<any>
  , next: HttpHandlerFn
) => {
  // console.log ( `refreshAndProceed: isRefreshing = ` + isRefreshing )
  if (!isRefreshing) {
    isRefreshing = true
    return authService.refreshAuthToken()
      .pipe(
        switchMap(res => {
          // console.log ( "refreshAndProceed: refreshAuthToken res = " + res )
          isRefreshing = false
          return next(addToken(req, res.access_token))
        }
        )
      )
  }
  return next(addToken(req, authService.token!))
}

const addToken = (req: HttpRequest<any>, token: string) => {
  return req.clone(
    {
      setHeaders: {
        "Authorization": `Bearer ${token}`
      },
      withCredentials: true
    }
  );
}
