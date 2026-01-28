import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from "@angular/router";
import { ArticleService } from '../article.service';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-article-display',
  standalone: true,
  imports: [RouterLink, ButtonModule],
  templateUrl: './article-display.html',
  styleUrl: './article-display.css',
})
export class ArticleDisplay {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private articleService = inject(ArticleService);

  article = signal<any>(null);

  constructor() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.articleService.getArticle(parseInt(id)).subscribe(data => {
        this.article.set(data);
      });
    }
  }

  onDelete(id: number) {
    this.articleService.deleteArticle(id).subscribe(() => {
      this.router.navigate(['/']);
    });
  }
}
