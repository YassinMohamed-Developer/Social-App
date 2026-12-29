import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { Observable } from 'rxjs';
import { RegisterUserData } from '../../models/register-user-data';

@Injectable({
  providedIn: 'root',
})
export class RegisterService {


  private readonly httpClient = inject(HttpClient);


  RegisterUser(User: RegisterUserData) : Observable<any> {
    return this.httpClient.post(`${environment.BaseUrl}/users/signup`, User);
  }
}
