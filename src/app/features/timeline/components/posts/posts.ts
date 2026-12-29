import { Component, inject, OnInit, signal } from '@angular/core';
import { PostService } from './Service/post-service';
import { PostData } from './models/post-data';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Comment } from './comment/comment';

@Component({
  selector: 'app-posts',
  imports: [ReactiveFormsModule, Comment],
  templateUrl: './posts.html',
  styleUrl: './posts.css',
})
export class Posts implements OnInit {

  content = new FormControl('')

  privacy = new FormControl('public')

  AllPosts = signal<PostData[]>([]);
  private readonly postservice = inject(PostService);
  previewImage = signal<File | null>(null);

  imgSrc = signal('');
  
  userid = signal('');
  ngOnInit() {
    const storedUser = localStorage.getItem('userid');
    if (storedUser) {
      this.userid.set(JSON.parse(storedUser)._id);
    }
    this.GetPostsData();
  }

  GetPostsData() : void {
    this.postservice.GetAllPosts().subscribe({
      next: (response) => {
        this.AllPosts.set(response.data.posts);
        console.log('Posts fetched successfully:', response.data.posts);
      },
      error: (error) => {
        console.error('Error fetching posts:', error.message);
      },
    });
  }

  changeFile(event: Event): void {
    const input = event.target as HTMLInputElement;

    if(input.files){
      this.previewImage.set(input.files[0])
      this.imgSrc.set(URL.createObjectURL(input.files[0]))
    }
  }

  removeImage(): void {
    this.previewImage.set(null);
    const fileInput = document.getElementById('file') as HTMLInputElement | null;
    if (fileInput) {
      fileInput.value = '';
    }
  }
  submitForm(event:SubmitEvent, resetform : HTMLFormElement) : void
  {
    event.preventDefault();

    let formData = new FormData();

    if(this.content.value){
      formData.append('body',this.content.value)

    }
    
    if(this.previewImage()){
      formData.append('image',this.previewImage()!)

    }
    if(this.privacy.value){
      formData.append('privacy',this.privacy.value)
    }

    this.postservice.CreatePost(formData).subscribe({
        next: (res) => {
          console.log(res)

          this.GetPostsData()
        },
        error:(err) => {
          console.log(err)
        },
        complete:() => {
          resetform.reset()

          this.previewImage.set(null)
        }
    })

  }
}