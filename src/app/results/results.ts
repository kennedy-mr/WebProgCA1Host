import { Component, inject } from '@angular/core';
import { MovieapiService } from '../movieapi-service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-results',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './results.html',
  
})
export class Results {
  movieService = inject(MovieapiService);

  protected nextPage() {
    this.movieService.nextPage('');
  };

  protected previousPage() {
    this.movieService.previousPage('');
  };
}
  