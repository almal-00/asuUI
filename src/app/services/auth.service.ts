import { Inject, Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, tap, catchError, throwError } from 'rxjs';
import { Router } from '@angular/router';
import { TokenResponse } from '../dto/token-response';
import { CookieService } from 'ngx-cookie-service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

    http          : HttpClient = inject (HttpClient)
    cookieService : CookieService = inject(CookieService)
    router        : Router = inject(Router)

    token         : string | null = null;
    refreshToken  : string | null = null;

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
                     .post<TokenResponse> ( 'https://alex.asudev.korundm.local/auth/realms/master/protocol/openid-connect/token'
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
                   .post<TokenResponse> ( 'https://alex.asudev.korundm.local/auth/realms/master/protocol/openid-connect/token'
                                        , body.toString()
                                        , { headers: new HttpHeaders().set('Content-Type', 'application/x-www-form-urlencoded') }
                                        )
                   .pipe (
                            tap ( val => { this.saveTokens(val) } )
                         ,  catchError ( err => {
                                                this.logOut()
                                                return throwError ( err )
                                              }
                                     )
                        )
    } // refreshAuthToken

    saveTokens ( res : TokenResponse )  {
        this.token = res.access_token;
        this.refreshToken = res.refresh_token;

        this.cookieService.set ( 'token', this.token );
        this.cookieService.set ( 'refreshToken', this.refreshToken );
    } // saveTokens
    
    logOut ()  {
        this.cookieService.delete ( 'token' )
        this.cookieService.delete ( 'refreshToken' )
        this.token = null
        this.refreshToken = null
        this.router.createUrlTree(['/login']);
    } // logOut

} // AuthService
