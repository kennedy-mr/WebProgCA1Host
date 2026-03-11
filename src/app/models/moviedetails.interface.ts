export interface MovieDetails {
    imdbID?: string;
    Title?: string;
    Year?: string;
    Director?: string;
    Poster?: string;
    Genre?: string;
    Plot?: string;
    Ratings?: { Source: string; Value: string }[];
    Response: string;
    Error?: string;
}