import { Routes } from '@angular/router';
import { ArticleList } from './articles/article-list/article-list';
import {ArticleCreate} from './articles/article-create/article-create';
import { ArticleDisplay } from './articles/article-display/article-display';

export const routes: Routes = [
    {path: '', component: ArticleList},
    {path: 'new-article', component: ArticleCreate},
    {path: 'articles/:id', component: ArticleDisplay},
    {path: 'edit/:id', component: ArticleCreate}
];
