import { Component, inject } from '@angular/core';
import { MovieapiService } from '../movieapi-service';

@Component({
  selector: 'app-details',
  imports: [],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details {

  movieService=inject(MovieapiService);

}
