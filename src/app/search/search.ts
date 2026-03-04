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

 // movieService=inject(MovieapiService);

  protected getMovie() {
        console.log(this.title);

    //this.movieService.getMovie(this.title);
    this.title='';
  }

}
