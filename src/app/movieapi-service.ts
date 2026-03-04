import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { MovieDetails } from './models/moviedetails.interface';

@Injectable({
  providedIn: 'root',
})
export class MovieapiService {

  public movie=signal<MovieDetails | null>(null);

  private _http=inject(HttpClient);
  private _baseUrl = "http://www.omdbapi.com/";
  private _apikey = "28c9a45c";

}
