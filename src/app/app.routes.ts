import { Routes } from '@angular/router';
import { PostListComponent } from './features/posts/post-list/post-list.component';
import { PostFormComponent } from './features/posts/post-form/post-form.component';
 

export const appRoutes: Routes = [
    { path: '', component: PostListComponent },
    { path: 'posts/new', component: PostFormComponent },
    { path: 'posts/:id/edit', component: PostFormComponent },
  
 ]