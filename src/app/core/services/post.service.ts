import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

@Injectable({ providedIn: 'root'})
export class PostService {

  private readonly API_URL = 'https://jsonplaceholder.typicode.com/posts';
  
  private http = inject(HttpClient);
  
  public getPosts(): Observable<Post[]> {
    return this.http.get<Post[]>(this.API_URL);
  }

  public getPost(id: number): Observable<Post> {
    return this.http.get<Post>(`${this.API_URL}/${id}`);
  }

  public createPost(post: Partial<Post>): Observable<Post> {
    return this.http.post<Post>(this.API_URL, post);
  }

  public updatePost(id: number, post: Partial<Post>): Observable<Post> {
    return this.http.put<Post>(`${this.API_URL}/${id}`, post);
  }

  public deletePost(id: number): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${id}`);
  }


}
