import { Component, inject, signal, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ArticleService } from '../article.service';

@Component({
  selector: 'app-article-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './article-form.html',
  styleUrl: './article-form.css'
})
export class ArticleForm implements OnInit {
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private articleService = inject(ArticleService);

  title = signal('');
  description = signal('');
  content = signal('');
  editId: string | null = null;

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.editId = id;
      this.articleService.getArticle(parseInt(id)).subscribe((data: any) => {
        this.title.set(data.title);
        this.description.set(data.description);
        this.content.set(data.content);
      });
    }
  }

  submit() {
    if (!this.title().trim() || !this.content().trim() || !this.description().trim()) {
      alert('Please fill the title, description and content!');
      return;
    }

    const articleData = {
      title: this.title(),
      description: this.description(),
      content: this.content()
    };

    if (this.editId) {
      this.articleService.updateArticle(parseInt(this.editId), articleData).subscribe(() => {
        this.router.navigate(['/articles', this.editId]);
      });
    } else {
      this.articleService.addArticle({ ...articleData, id: Date.now() }).subscribe(() => {
        this.router.navigate(['/']);
      });
    }
  }
}