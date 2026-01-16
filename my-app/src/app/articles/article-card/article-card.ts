import { Component, input } from '@angular/core';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-article-card',
  imports: [RouterLink],
  standalone: true,
  templateUrl: './article-card.html',
  styleUrl: '../../app.css',
})
export class ArticleCard {
  id = input.required<number>()
  title = input.required<string>();
  description = input.required<string>();
  content = input.required<string>();
}
