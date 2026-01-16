import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ArticleDisplay } from './article-display';

describe('ArticleDisplay', () => {
  let component: ArticleDisplay;
  let fixture: ComponentFixture<ArticleDisplay>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ArticleDisplay]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ArticleDisplay);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
