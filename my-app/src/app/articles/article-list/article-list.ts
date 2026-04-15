import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { ArticleCard } from '../article-card/article-card';
import { ArticleService } from '../article.service';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { HostListener } from '@angular/core';
import { trigger, transition, style, animate, query, stagger } from '@angular/animations';

@Component({
  selector: 'app-article-list',
  standalone: true,
  imports: [CommonModule, RouterLink, ButtonModule, ArticleCard, TableModule],
  templateUrl: './article-list.html',
  animations: [
    trigger('listAnimation', [
      transition('* <=> *', [
        query(':enter', [
          style({ opacity: 0, transform: 'translateY(20px)' }),
          stagger(100, [
            animate('500ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
          ])
        ], { optional: true })
      ])
    ])
  ]
})
export class ArticleList implements OnInit {
  private articleService = inject(ArticleService);
  constructor(private router: Router) {}
  articles = this.articleService.articles;

  ngOnInit() {
    this.articleService.loadArticles();
  }

  @HostListener('window:keydown', ['$event'])
handleKeyDown(event: KeyboardEvent) {
  if (event.altKey && event.key === 'n') {
    event.preventDefault();
    this.router.navigate(['/new-article']);
  }
  if (event.key === 'Escape') {
    this.router.navigate(['/']);
  }
}
}