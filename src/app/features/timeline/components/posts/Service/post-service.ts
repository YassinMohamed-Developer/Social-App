import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PostService {


  headers = {
    headers: {
    'Authorization': `Bearer ${localStorage.getItem('token')}`,
  }
};
  private readonly httpclient = inject(HttpClient);

  GetAllPosts() : Observable<any> {
    return this.httpclient.get(environment.BaseUrl +
        '/posts', this.headers);
  }

  CreatePost(body:object) : Observable<any>{
    return this.httpclient.post(environment.BaseUrl + '/posts',body,this.headers)
  }
}
