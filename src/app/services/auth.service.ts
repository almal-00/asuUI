import { Inject, Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, tap, catchError, throwError } from 'rxjs';
import { Router } from '@angular/router';
import { TokenResponse } from '../dto/token-response';
import { CookieService } from 'ngx-cookie-service';

import { environmentURL } from '../../environments/environmentURL';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

    http          : HttpClient = inject (HttpClient)
    cookieService : CookieService = inject(CookieService)
    router        : Router = inject(Router)

    token               : string | null = null
    refreshToken        : string | null = null
    got                 : string | null = null
    expiresIn           : number | 0 = 0
    refreshExpiresIn    : number | 0 = 0
    tokenType           : string | null = null
    sessionState        : string | null = null
    scope               : string | null = null

    constructor() { }

    ngOnInit(): void {
        this.cookieService.delete ( 'token' )
        this.cookieService.delete ( 'refreshToken' )
        this.token = null
        this.refreshToken = null
    }

    get isAuth()  {
      if  ( ! this.token )  {
          this.token = this.cookieService.get ( 'token' ) 
          this.refreshToken = this.cookieService.get ( 'refreshToken' ) 
      }
      return !!this.token;
    }

    login ( payload : { username : string
                     , password : string
                     }
          )  {

      const body = new HttpParams().set ( 'username', payload.username )
                                   .set ( 'password', payload.password )
                                   .set ( 'client_id', 'asuUI' )
                                   //.set ( 'client_secret', 'd6168df5-3493-4559-b103-f939cdc05fb3' )
                                   .set ( 'grant_type', 'password' )
      try {
          return this.http
                     .post<TokenResponse> ( environmentURL.token
                                          , body.toString()
                                          , { headers: new HttpHeaders().set('Content-Type', 'application/x-www-form-urlencoded') }

                                          ).pipe ( tap ( val => { this.saveTokens(val) } ) )
      }
      catch (e) {
          console.log ( (e as Error).message );
      }
      return new  Observable();

    } // login
    
    refreshAuthToken ()  {
        const body = new HttpParams().set ( 'refresh_token', this.refreshToken! )
                                     .set ( 'client_id', 'asuUI' )
                                     .set ( 'grant_type', 'refresh_token' )
        return this.http
                   .post<TokenResponse> ( environmentURL.token
                                        , body.toString()
                                        , { headers: new HttpHeaders().set('Content-Type', 'application/x-www-form-urlencoded') }
                                        )
                   .pipe (
                            tap ( val => { 
                                            //console.log ( "refreshAuthToken: saveTokens: val = " + val )
                                            this.saveTokens ( val )
                                         }
                                )
                         ,  catchError ( err => {
                                                //console.log ( "refreshAuthToken: catchError: err = " + JSON.stringify(err) )
                                                this.logOut()
                                                return throwError ( err )
                                              }
                                     )
                        )
    } // refreshAuthToken

    saveTokens ( res : TokenResponse )  {
        this.token              = res.access_token
        this.refreshToken       = res.refresh_token
        this.got                = new Date().toLocaleString() 
        this.expiresIn          = res.expires_in 
        this.refreshExpiresIn   = res.refresh_expires_in 
        this.tokenType          = res.token_type 
        this.sessionState       = res.session_state 
        this.scope              = res.scope 
        

        this.cookieService.set ( 'token'            , this.token )
        this.cookieService.set ( 'refreshToken'     , this.refreshToken )
        this.cookieService.set ( 'got'              , this.got )
        this.cookieService.set ( 'expiresIn'        , "" + this.expiresIn )
        this.cookieService.set ( 'refreshExpiresIn' , "" + this.refreshExpiresIn )
        this.cookieService.set ( 'tokenType'        , this.tokenType )
        this.cookieService.set ( 'sessionState'     , this.sessionState )
        this.cookieService.set ( 'scope'            , this.scope )
    } // saveTokens
    
    logOut ()  {
        this.cookieService.delete ( 'token' )
        this.cookieService.delete ( 'refreshToken' )
        this.cookieService.delete ( 'expiresIn' )
        this.cookieService.delete ( 'refreshExpiresIn' )
        this.cookieService.delete ( 'tokenType' )
        this.cookieService.delete ( 'sessionState' )
        this.cookieService.delete ( 'scope' )
        this.token = null
        this.refreshToken = null
        //console.log ( "logOut: route to /login" )
        this.router.navigate(['/login'])
    } // logOut

} // AuthService
