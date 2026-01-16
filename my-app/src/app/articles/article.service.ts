import { Injectable, signal, inject } from '@angular/core';
import {HttpClient} from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class ArticleService {
  private http = inject(HttpClient);
  private apiUrl = "http://localhost:3000/api/articles";

  articles = signal<{id: number;title:string; description: string; content:string}[]>([]);

  constructor() {
    this.loadArticles();
  }

  loadArticles() {
    this.http.get<{id: number;title:string; description: string; content:string}[]>(this.apiUrl).subscribe(data => this.articles.set(data))
  }

  addArticle(article: { id: number;title:string; description: string; content:string }) {
    return this.http.post(this.apiUrl, article);
  }
  
  getArticle(id:number) {
    return this.http.get(`http://localhost:3000/api/articles/${id}`);
  }

  updateArticle(id:number, data: any){
    return this.http.put(`${this.apiUrl}/${id}`, data)
  }

  deleteArticle(id:number) {
    return this.http.delete(`${this.apiUrl}/${id}`)
  }
}
