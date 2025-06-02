import { Component, Inject, Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';
import { FormGroup, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';

import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.css'
})
export class LoginPageComponent {
  authService : AuthService = inject ( AuthService);
  form : FormGroup = new FormGroup( { username: new FormControl(null,Validators.required)
                                    , password: new FormControl(null,Validators.required)
                                    }
                                  );
  router : Router = inject(Router);
                                  
  onSubmit ( event: Event ) {

    if  ( this.form.valid ) {
      // console.log(this.form.value);
      this.authService
          .login(this.form.value)
          .subscribe ( res => {
                                // console.log ( res );
                                this.router.navigate([''])
                             }
                   );
    }
  }
}
