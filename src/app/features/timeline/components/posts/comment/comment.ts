import { CommentData } from './../models/comment-data';
import { Component, inject, input, OnInit, signal } from '@angular/core';
import { CommentService } from '../Service/comment-service';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ReplyComment } from './reply-comment/reply-comment';

@Component({
  selector: 'app-comment',
  imports: [ReactiveFormsModule, ReplyComment],
  templateUrl: './comment.html',
  styleUrl: './comment.css',
})
export class Comment implements OnInit {
  
  private readonly commentService = inject(CommentService);
  
  postId = input.required<string>();
  page = signal(1)
  hasNext = signal(false)
  limit = 10;

  content = new FormControl('');
  isSubmitting = signal(false);

  Comments = signal<CommentData[]>([]);

  private goToPage(page:number) : void{

    if(page < 1) return;
    this.commentService.GetPostComment(page,this.limit,this.postId()).subscribe({
      next: (res:any) => {
        const list = res.data?.comments ?? [];
        this.Comments.set(list);
        this.page.set(page);
        this.hasNext.set(list.length === this.limit);
      },
      error: err => console.log(err),
    })
  }
  GetCommentData(page:number)
  {
    this.goToPage(page)
  }
  CreateComment(): void {
    const commentContent = this.content.value?.trim();

    if (!commentContent || this.isSubmitting()) {
      return;
    }

    this.isSubmitting.set(true);

    this.commentService.PostComment({ content: commentContent }, this.postId()).subscribe({
      next: (response) => {
        this.content.reset();
        this.GetCommentData(this.page());
        this.isSubmitting.set(false);
      },
      error: (err) => {
        console.log(err);
        this.isSubmitting.set(false);
      },
    });
  }
  ngOnInit(): void {
    this.GetCommentData(this.page())
  }

  ViewMore(page:number):void{
    if(page < 1) return;
    this.commentService.GetPostComment(page,this.limit,this.postId()).subscribe({
      next: (res:any) => {
        const list = res.data?.replies ?? [];
        this.Comments.set(list);
        this.page.set(page);
        this.hasNext.set(list.length === this.limit);
      },
      error: err => console.log(err),
    })
  }
}
