import { Component, inject } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';

import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-info',
  standalone: true,
  imports: [],
  templateUrl: './info.component.html',
  styleUrl: './info.component.css'
})
export class InfoComponent {
    
    authSerice : AuthService = inject ( AuthService )
    cookieService : CookieService = inject(CookieService)
    
    getToken ()  {
        return this.cookieService.get ( 'token' )
    }
    getRefreshToken ()  {
        return this.cookieService.get ( 'refreshToken' )
    }
    getExpiresIn()  {    
        return this.cookieService.get ( 'expiresIn' )
    }
    getGot()  {    
        return this.cookieService.get ( 'got' )
    }
    getRefreshExpiresIn ()  {
        return this.cookieService.get ( 'refreshExpiresIn' )
    }
    getTokenType()  {
        return this.cookieService.get ( 'tokenType' )
    }
    getSessionState()  {
        return this.cookieService.get ( 'sessionState' )
    }
    getScope ()  {
        return this.cookieService.get ( 'scope' )
    }
}
