import { Component, inject, signal, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ArticleService } from '../article.service';
import { InputTextModule } from 'primeng/inputtext';
import { TextareaModule } from 'primeng/textarea';
import { ButtonModule } from 'primeng/button';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';


@Component({
  selector: 'app-article-form',
  standalone: true,
  imports: [FormsModule, InputTextModule, TextareaModule, ButtonModule, ReactiveFormsModule],
  templateUrl: './article-form.html',
  styleUrl: './article-form.css'
})
export class ArticleForm implements OnInit {
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private articleService = inject(ArticleService);

  editId: string | null = null;

  articleForm = new FormGroup({
    title: new FormControl('', [Validators.required, Validators.minLength(5)]),
    description: new FormControl('', [Validators.required, Validators.maxLength(100)]),
    content: new FormControl('', [Validators.required, Validators.minLength(20)])
  });

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.editId = id;
      this.articleService.getArticle(parseInt(id)).subscribe((data: any) => {
        this.articleForm.patchValue(data);
      });
    }
  }

  submit() {
    if (this.articleForm.invalid) {
      this.articleForm.markAllAsTouched();
      return;
    }

    const articleData = this.articleForm.value;

    if (this.editId) {
      this.articleService.updateArticle(parseInt(this.editId), articleData as any).subscribe(() => {
        this.router.navigate(['/articles', this.editId]);
      });
    } else {
      this.articleService.addArticle({ ...articleData, id: Date.now() } as any).subscribe(() => {
        this.router.navigate(['/']);
      });
    }
  }
}