import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { NgxPaginationModule } from 'ngx-pagination';
import { Post, PostService } from '../../../core/services/post.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-post-list',
  standalone: true,
  imports: [CommonModule, NgxPaginationModule],
  templateUrl: './post-list.component.html',
  styleUrl: './post-list.component.css'
})
export class PostListComponent implements OnInit {
  
  private postService = inject(PostService);
  private router = inject(Router);

  public posts: Post[] = new Array<Post>();
  public itemsPerPage = 10;
  public page = 1;
  public isLoading = true;
  public error: string | null = null;

  ngOnInit(): void {
    this.getPosts();
  }

  private getPosts(): void {
    this.postService.getPosts().subscribe({
      next: (data) => {
        this.posts = data;
        this.isLoading = false;
      },
      error: () => {
        this.error = 'Erro ao carregar posts';
        this.isLoading = false;
      }
    });
  }

  public delete(id: number): void {
    this.postService.deletePost(id).subscribe(() => {
      this.posts = this.posts.filter(p => p.id !== id);
    });
  }

  public edit(id: number): void {
    this.router.navigate(['/posts', id, 'edit']);
  }


}
