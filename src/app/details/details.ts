import { Component, inject } from '@angular/core';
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

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.movieService.getMovie(id);
      }
    });
  }

  constructor(private location: Location) { }

  backClicked() {
    this.location.back();
  }
}
  