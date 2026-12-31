import { CommentData } from './../models/comment-data';
import { Component, inject, input, OnInit, signal } from '@angular/core';
import { CommentService } from '../Service/comment-service';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ReplyComment } from './reply-comment/reply-comment';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-comment',
  imports: [ReactiveFormsModule, ReplyComment,DatePipe],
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

  currentUserId = signal('');
  editingCommentId = signal<string | null>(null);
  editContent = new FormControl('');
  isUpdating = signal(false);
  deletingCommentId = signal<string | null>(null);
  likingCommentId = signal<string | null>(null);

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

  startEdit(comment: CommentData): void {
    this.editingCommentId.set(comment._id);
    this.editContent.setValue(comment.content);
  }

  cancelEdit(): void {
    this.editingCommentId.set(null);
    this.editContent.reset('');
  }

  UpdateComment(commentId: string): void {
    const updatedContent = this.editContent.value?.trim();

    if (!updatedContent || this.isUpdating()) {
      return;
    }

    this.isUpdating.set(true);

    this.commentService.UpdateComment(this.postId(), commentId, { content: updatedContent }).subscribe({
      next: () => {
        this.Comments.update((comments) =>
          comments.map((comment) =>
            comment._id === commentId ? { ...comment, content: updatedContent } : comment
          )
        );
        this.cancelEdit();
        this.isUpdating.set(false);
      },
      error: (err) => {
        console.log(err);
        this.isUpdating.set(false);
      },
    });
  }

  DeleteComment(commentId: string): void {
    if (this.deletingCommentId()) {
      return;
    }

    this.deletingCommentId.set(commentId);

    this.commentService.DeleteComment(this.postId(), commentId).subscribe({
      next: () => {
        this.Comments.update((comments) =>
          comments.filter((comment) => comment._id !== commentId)
        );
        if (this.editingCommentId() === commentId) {
          this.cancelEdit();
        }
        this.deletingCommentId.set(null);
      },
      error: (err) => {
        console.log(err);
        this.deletingCommentId.set(null);
      },
    });
  }

  isCommentLiked(comment: CommentData): boolean {
    const userId = this.currentUserId();
    return Boolean(userId) && comment.likes.includes(userId);
  }

  LikeComment(commentId: string): void {
    if (this.likingCommentId() === commentId) {
      return;
    }

    this.likingCommentId.set(commentId);

    this.commentService.LikeComment(this.postId(), commentId).subscribe({
      next: () => {
        const userId = this.currentUserId();
        this.Comments.update((comments) =>
          comments.map((comment) => {
            if (comment._id !== commentId) {
              return comment;
            }
            const alreadyLiked = comment.likes.includes(userId);
            return {
              ...comment,
              likes: alreadyLiked
                ? comment.likes.filter((id) => id !== userId)
                : [...comment.likes, userId],
            };
          })
        );
        this.likingCommentId.set(null);
      },
      error: (err) => {
        console.log(err);
        this.likingCommentId.set(null);
      },
    });
  }

  ngOnInit(): void {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        this.currentUserId.set(JSON.parse(storedUser)._id ?? '');
      } catch {
        console.error('Invalid stored user data');
      }
    }

    const storedUserId = localStorage.getItem('userid');
    if (storedUserId && !this.currentUserId()) {
      try {
        this.currentUserId.set(JSON.parse(storedUserId)._id ?? '');
      } catch {
        console.error('Invalid stored user id');
      }
    }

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
