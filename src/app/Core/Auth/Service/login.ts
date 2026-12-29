import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { LoginUserData } from '../../models/login-user-data';
import { environment } from '../../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class LoginService {

  private readonly httpclient = inject(HttpClient);


  LoginUser(User: LoginUserData) : Observable<any> {
    return this.httpclient.post(environment.BaseUrl + '/users/signin', User);
  }

}
