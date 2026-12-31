
import { Replycommentdata } from '../../models/replycommentdata';
import { CommentService } from './../../Service/comment-service';
import { Component, inject, input, OnInit, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-reply-comment',
  imports: [ReactiveFormsModule],
  templateUrl: './reply-comment.html',
  styleUrl: './reply-comment.css',
})
export class ReplyComment implements OnInit {


  ngOnInit(): void {
    this.GetCommentRepliesData(this.page());
  }

  private readonly commentService = inject(CommentService)
  postId = input.required<string>();
  commentId = input.required<string>();
  page = signal(1)
  hasNext = signal(false)
  limit = 10;
  Comments = signal<Replycommentdata[]>([]);
  content = new FormControl('');
  isSubmitting = signal(false);



  private goToPage(page:number) : void{

    if(page < 1) return;
    this.commentService.GetCommentReplies(page,this.limit,this.postId(),this.commentId()).subscribe({
      next: (res:any) => {
        const list = res.data?.replies ?? [];
        this.Comments.set(list);
        this.page.set(page);
        this.hasNext.set(list.length === this.limit);
      },
      error: err => console.log(err),
    })
  }
    ViewMore(page:number):void{
    if(page < 1) return;
    this.commentService.GetCommentReplies(page,this.limit,this.postId(),this.commentId()).subscribe({
      next: (res:any) => {
        const list = res.data?.replies ?? [];
        this.Comments.set(list);
        this.page.set(page);
        this.hasNext.set(list.length === this.limit);
      },
      error: err => console.log(err),
    })
  }

  GetCommentRepliesData(page:number) : void{
    this.goToPage(page)
  }

  CreateComment() : void{
    const replyContent = this.content.value?.trim();

    if (!replyContent || this.isSubmitting()) {
      return;
    }

    this.isSubmitting.set(true);

    this.commentService.CreateCommentReply(
      this.postId(),
      this.commentId(),
      { content: replyContent },
    ).subscribe({
      next:(res) => {
        this.content.reset();
        this.GetCommentRepliesData(this.page())
        this.isSubmitting.set(false);
      },
      error:(err) => {
        console.log(err.message);
        this.isSubmitting.set(false);
      }
    })
  }

}
