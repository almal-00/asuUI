import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http'
import { inject, Injectable } from '@angular/core'
import { catchError, Observable, tap, throwError } from 'rxjs'
import { TokenResponse } from '../dto/token-response'
import { environmentURL } from '../../environments/environmentURL'
import { CookieService } from 'ngx-cookie-service'
import { Router } from '@angular/router'

@Injectable({
  providedIn: 'root',
})
export class Auth {

  httpClient = inject(HttpClient)
  cookieService = inject(CookieService)
  router = inject ( Router )

  token: string | null = null
  refreshToken: string | null = null
  got: string | null = null
  expiresIn: number | 0 = 0
  refreshExpiresIn: number | 0 = 0
  tokenType: string | null = null
  sessionState: string | null = null
  scope: string | null = null

  login(payload: { username: string, password: string }): Observable<TokenResponse> {

    const body = new HttpParams()
      .set('username', payload.username)
      .set('password', payload.password)
      .set('client_id', 'asuUI')
      .set('grant_type', 'password')

    return this.httpClient.post<TokenResponse>(environmentURL.token
      , body.toString()
      , { headers: new HttpHeaders().set('Content-Type', 'application/x-www-form-urlencoded') }
    ).pipe(
      tap(val => {
        //console.log ( "Auth.login: " + JSON.stringify(val) )
        this.saveTokens(val)
      })
    )

  }

  get isAuth() {

    //console.log ( "Auth.isAuth: this.token = " + this.token )

    if (!this.token) {
      this.token = this.cookieService.get('token')
      this.refreshToken = this.cookieService.get('refreshToken')
    }
    return !!this.token

  }

  saveTokens(res: TokenResponse) {
    
    this.token = res.access_token
    this.refreshToken = res.refresh_token
    this.got = new Date().toLocaleString()
    this.expiresIn = res.expires_in
    this.refreshExpiresIn = res.refresh_expires_in
    this.tokenType = res.token_type
    this.sessionState = res.session_state
    this.scope = res.scope

    // console.log ( "saveTokens: this.token = " + this.token )

    this.cookieService.set('token', this.token)
    this.cookieService.set('refreshToken', this.refreshToken)
    this.cookieService.set('got', this.got)
    this.cookieService.set('expiresIn', "" + this.expiresIn)
    this.cookieService.set('refreshExpiresIn', "" + this.refreshExpiresIn)
    this.cookieService.set('tokenType', this.tokenType)
    this.cookieService.set('sessionState', this.sessionState)
    this.cookieService.set('scope', this.scope)
  }

  getToken() : string {
    if ( ! this.token )  {
      return this.cookieService.get('token')
    }
    return this.token
  }

  refreshAuthToken(): Observable<TokenResponse> {

    const body = new HttpParams()
      .set('refresh_token', this.refreshToken!)
      .set('client_id', 'asuUI')
      .set('grant_type', 'refresh_token')

    return this.httpClient
      .post<TokenResponse>(environmentURL.token
        , body.toString()
        , { headers: new HttpHeaders().set('Content-Type', 'application/x-www-form-urlencoded') }
      ).pipe(
        tap (val => {
          //console.log ( "refreshAuthToken: saveTokens: val = " + val )
          this.saveTokens(val)
        }),
        catchError ( err => {
          //console.log ( "refreshAuthToken: catchError: err = " + JSON.stringify(err) )
          this.logOut()
          return throwError(err)
        })
      )
  }

  logOut() {
    this.cookieService.delete('token')
    this.cookieService.delete('refreshToken')
    this.cookieService.delete('expiresIn')
    this.cookieService.delete('refreshExpiresIn')
    this.cookieService.delete('tokenType')
    this.cookieService.delete('sessionState')
    this.cookieService.delete('scope')
    this.token = null
    this.refreshToken = null
    //console.log ( "logOut: route to /login" )
    this.router.navigate(['/login'])
  }

}
