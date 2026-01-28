import { Component, input } from '@angular/core';
import { RouterLink } from "@angular/router";
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-article-card',
  imports: [RouterLink, CardModule, ButtonModule],
  standalone: true,
  templateUrl: './article-card.html'
})
export class ArticleCard {
  id = input.required<number>()
  title = input.required<string>();
  description = input.required<string>();
  content = input.required<string>();
}
