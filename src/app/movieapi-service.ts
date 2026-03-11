import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { take } from 'rxjs';
import { MovieDetails, MovieResults, SearchResults } from './models/moviedetails.interface';

@Injectable({
  providedIn: 'root',
})
export class MovieapiService {

  public movie=signal<MovieDetails | null>(null);
  public movies=signal<MovieResults[]>([]);

  private _http=inject(HttpClient);
  private _baseUrl = "http://www.omdbapi.com/";
  private _apikey = "28c9a45c";


  getMovie(title:string) {

    const url = this._baseUrl + "?t=" + title + "&apikey=" + this._apikey;
    this._http.get<SearchResults>(url)
      .pipe(take(1))
      .subscribe(data => {
        this.movie.set(data.Search[0]);
        console.log(this.movie());
      });
  }
}
