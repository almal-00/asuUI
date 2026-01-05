import { Component, DestroyRef, inject } from '@angular/core'
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms'
import { Auth } from '../auth/auth'
import { Router } from '@angular/router'
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'
import { Subject } from 'rxjs'


@Component({
  selector: 'asu-login-page',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login-page.html',
  styleUrl: './login-page.css',
})
export class LoginPage {

  private auth = inject ( Auth )
  private router = inject(Router)
  private componentIsDestroyed$ = new Subject<boolean>()
  private destroyRef = inject(DestroyRef)

  form : FormGroup = new FormGroup( { username: new FormControl(null,Validators.required)
                                    , password: new FormControl(null,Validators.required)
                                    }
                                  );
  onSubmit () {

    if ( this.form.valid )  {
    
      this.auth.login ( this.form.value )
      .pipe ( takeUntilDestroyed(this.destroyRef) )
      .subscribe ( res => {
        // console.log ( "login.onSubmit: res.access_token = " + res.access_token ) 
        this.router.navigate([''])
      })
        
    }

  }

  ngOnDestroy() {
    this.componentIsDestroyed$.next(true);
    this.componentIsDestroyed$.complete();
  }

}
