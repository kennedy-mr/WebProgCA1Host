import { Component, inject, input } from '@angular/core';
import { MovieapiService } from '../movieapi-service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Location } from '@angular/common';


@Component({
  selector: 'app-details',
  imports: [RouterLink],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details {
  movieService = inject(MovieapiService);
  route = inject(ActivatedRoute);
  
  protected id = input.required<string>();
  ngOnInit() {
  let movieID=this.id();
  this.movieService.getMovie(movieID);
  }

  constructor(private location: Location) { }

  backClicked() {
    this.location.back();
  }
}
  