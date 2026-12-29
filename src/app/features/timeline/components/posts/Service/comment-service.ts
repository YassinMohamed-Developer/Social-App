import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class CommentService {

  headers = {
    headers: {
    'Authorization': `Bearer ${localStorage.getItem('token')}`,
    }
  }

  private readonly httpClient = inject(HttpClient)

  GetPostComment(pagenumber:number = 1,limit:number = 10,postId:any):Observable<any>
  { 
    return this.httpClient.get(environment.BaseUrl +
      `/posts/${postId}/comments?page=${pagenumber}&limit=${limit}`,this.headers)
  }

  PostComment(body:object,postId:string) : Observable<any>
  {
    return this.httpClient.post(environment.BaseUrl +
        `/posts/${postId}/comments`,body,this.headers)
  }
}
