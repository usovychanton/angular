import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ArticleForm } from '../article-form/article-form';
import { ArticleService } from '../article.service';

@Component({
  selector: 'app-article-create',
  imports: [ArticleForm],
  templateUrl: './article-create.html',
})
export class ArticleCreate {

  constructor(
    private articleService: ArticleService,
    private router: Router
  ) {}

  addArticle(article: { id: number; title: string; description: string; content: string; }) {
    this.articleService.addArticle(article);
    this.router.navigate(['/']);
  }
}
