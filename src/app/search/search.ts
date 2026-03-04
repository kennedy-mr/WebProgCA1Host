import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MovieapiService } from '../movieapi-service';

@Component({
  selector: 'app-search',
  imports: [FormsModule],
  templateUrl: './search.html',
  styleUrl: './search.css',
})
export class Search {

  protected title: string = '';

  movies=inject(MovieapiService);

  protected getMovie() {
    this.movies.getMovie(this.title);
    this.title='';
  }

}
