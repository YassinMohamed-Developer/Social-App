import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { LoginService } from '../../Core/Auth/Service/login';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  private readonly router = inject(Router);
  private readonly loginService = inject(LoginService);

  readonly loginform = new FormGroup({
    username: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    password: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
  });

  onSubmit() : void {
    if (this.loginform.valid) {
      const loginData = this.loginform.getRawValue();
      this.loginService.LoginUser(loginData).subscribe({
        next: (response) => {
          console.log('Login successful:', response);
          if(response.success)
            {
              localStorage.setItem('token', response.data.token);
              const user = response.data.user;
              if (user) {
                localStorage.setItem('user', JSON.stringify(user));
              }
              this.router.navigate(['/timeline']);
          }
        },
        error: (error) => {
          console.error('Login failed:', error);
        }
      });
    }
  }
}
