import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class CommentService {

  private readonly httpClient = inject(HttpClient)

  GetPostComment(pagenumber:number = 1,limit:number = 10,postId:string):Observable<any>
  { 
    return this.httpClient.get(environment.BaseUrl +
      `/posts/${postId}/comments?page=${pagenumber}&limit=${limit}`)
  }

  PostComment(body:object,postId:string) : Observable<any>
  {
    return this.httpClient.post(environment.BaseUrl +
        `/posts/${postId}/comments`,body)
  }

  GetCommentReplies(pagenumber:number = 1,limit:number = 10,postid:string,commentId:string):Observable<any>
  {
    return this.httpClient.get(environment.BaseUrl + 
      `/posts/${postid}/comments/${commentId}/replies?page=${pagenumber}&limit=${limit}`)
  }

  CreateCommentReply(postid:string,commentid:string,body:object):Observable<any>{
    return this.httpClient.post(environment.BaseUrl + 
      `/posts/${postid}/comments/${commentid}/replies`, body)
  }

  UpdateComment(postId:string,commentId:string,body:object):Observable<any>{
    return this.httpClient.put(environment.BaseUrl +
      `/posts/${postId}/comments/${commentId}`, body)
  }

  DeleteComment(postId:string,commentId:string):Observable<any>{
    return this.httpClient.delete(environment.BaseUrl +
      `/posts/${postId}/comments/${commentId}`)
  }

  LikeComment(postId:string,commentId:string):Observable<any>{
    return this.httpClient.put(environment.BaseUrl +
      `/posts/${postId}/comments/${commentId}/like`, null)
  }
}
