import { Component, inject, OnInit } from '@angular/core';
import { CommonModule, NgFor } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ArticleCard } from '../article-card/article-card';
import { ArticleService } from '../article.service';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';

@Component({
  selector: 'app-article-list',
  imports: [CommonModule, RouterLink, ButtonModule, ArticleCard, TableModule],
  templateUrl: './article-list.html',
  styleUrl: './article-list.css',
})
export class ArticleList implements OnInit{
private articleService = inject(ArticleService);
  articles = this.articleService.articles;

ngOnInit() {
    this.articleService.loadArticles(); // принудительно обновляем данные при входе
  }
}
