import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ArticleCreate } from './article-create';
import { RouterLink } from '@angular/router';
import { ArticleForm } from '../article-form/article-form';

describe('ArticleCreate', () => {
  let component: ArticleCreate;
  let fixture: ComponentFixture<ArticleCreate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ArticleCreate, RouterLink, ArticleForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ArticleCreate);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
