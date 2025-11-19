import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { PostService } from '../../../core/services/post.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Post } from '../../../shared/models/post';

@Component({
  selector: 'app-post-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './post-form.component.html',
  styleUrl: './post-form.component.css'
})

export class PostFormComponent implements OnInit {
  private formBuilder = inject(FormBuilder);
  private postService = inject(PostService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  
  public isEditMode = false;
  public postId: number | null = null;
  public isSaving = false;

  public postForm = this.formBuilder.group({
    title: ['', Validators.required],
    body: ['', Validators.required]
  });

  ngOnInit(): void {
    this.initForm();
  }

  private initForm(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.postId = +id;
      this.postService.getPost(this.postId).subscribe(post => {
        this.postForm.patchValue(post);
      });
    }
  }

  public save(): void {
    if (this.postForm.invalid) {
      this.postForm.markAllAsTouched();
      return;
    }
  
    this.isSaving = true;

    const post: Post = {
      userId: 1,
      title: this.postForm.value.title ?? '',
      body: this.postForm.value.body ?? '',
      ...(this.postId !== null ? { id: this.postId } : {})
    };
  
    const request = this.isEditMode
      ? this.postService.updatePost(this.postId!, post)
      : this.postService.createPost(post);
  
    request.subscribe({
      next: () => this.router.navigate(['/']),
      complete: () => this.isSaving = false
    });
  }

  public cancel(): void {
    this.router.navigate(['/']);
  }

}
