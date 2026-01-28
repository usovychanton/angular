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

  articleForm = new FormGroup({
    title: new FormControl('', [
      Validators.required, 
      Validators.minLength(5)
    ]),
    description: new FormControl('', [
      Validators.required,
      Validators.maxLength(100)
    ]),
    content: new FormControl('', [
      Validators.required,
      Validators.minLength(20)
    ])
  });

  submit() {
    

    const articleData = {
      title: this.title(),
      description: this.description(),
      content: this.content()
    };

    if (this.articleForm.valid) {
      if (this.editId) {
      this.articleService.updateArticle(parseInt(this.editId), articleData).subscribe(() => {
        this.router.navigate(['/articles', this.editId]);
      });
    } else {
      this.articleService.addArticle({ ...articleData, id: Date.now() }).subscribe(() => {
        this.router.navigate(['/']);
      });
    }
    } else {
      this.articleForm.markAllAsTouched();
    }

    
  }
}

