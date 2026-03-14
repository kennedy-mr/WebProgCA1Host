import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { take } from 'rxjs';
import { MovieDetails, MovieResults, SearchResults } from './models/moviedetails.interface';

@Injectable({
  providedIn: 'root',
})
export class MovieapiService {
  
  private lastSearchTitle: string = '';
  public movie=signal<MovieDetails | null>(null);
  public movies=signal<MovieResults[]>([]);
  public totalResults=signal<string | null>(null);
  public maxPages=signal<number | null>(null);
  public currentPage=signal<number>(1);  

  private _http=inject(HttpClient);
  private _baseUrl = "http://www.omdbapi.com/";
  private _apikey = "28c9a45c";

  getMovie(id:string) {
    const url = this._baseUrl + "?i=" + id + "&apikey=" + this._apikey;
    this._http.get<MovieDetails>(url)
      .pipe(take(1))
      .subscribe(data => {
        this.movie.set(data);
      });
  }

  getMovies(title:string) {

    this.currentPage.set(1);
    this.maxPages.set(null);
    this.lastSearchTitle = title;
    const url = this._baseUrl + "?s=" + title + "&apikey=" + this._apikey;
    this._http.get<SearchResults>(url)
      .pipe(take(1))
      .subscribe(data => {
        if (data && data.Response === 'True' && Array.isArray(data.Search)) {
          this.movies.set(data.Search);
          if (data.totalResults) {
            const total = parseInt(data.totalResults, 10);
            const pages = Math.ceil(total / 10);
            this.maxPages.set(pages);
          }
        } else {
          this.movies.set([]);
        }
      });
  }

  nextPage(title: string) {
    const nextPage = this.currentPage() + 1;
    if (this.maxPages() && nextPage > this.maxPages()!) {
      return;
    }
    const url = this._baseUrl + "?s=" + this.lastSearchTitle + "&page=" + nextPage + "&apikey=" + this._apikey;
    this._http.get<SearchResults>(url)
      .pipe(take(1))
      .subscribe(data => {
        if (data && data.Response === 'True' && Array.isArray(data.Search)) {
          this.movies.set(data.Search);
          this.currentPage.set(nextPage);
          if (data.totalResults) {
            const total = parseInt(data.totalResults, 10);
            const pages = Math.ceil(total / 10);
            this.maxPages.set(pages);
          }
        }
      });
  }

  previousPage(title: string) {
    const previousPage = this.currentPage() - 1;
    if (previousPage < 1) {
      return;
    }
    const url = this._baseUrl + "?s=" + this.lastSearchTitle + "&page=" + previousPage + "&apikey=" + this._apikey;
    this._http.get<SearchResults>(url)
      .pipe(take(1))
      .subscribe(data => {
        if (data && data.Response === 'True' && Array.isArray(data.Search)) {
          this.movies.set(data.Search);
          this.currentPage.set(previousPage);
          if (data.totalResults) {
            const total = parseInt(data.totalResults, 10);
            const pages = Math.ceil(total / 10);
            this.maxPages.set(pages);
          }
        }
      });
  }

}
