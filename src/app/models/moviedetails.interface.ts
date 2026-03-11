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

export interface SearchResults {
    Search: MovieDetails[];
    totalResults?: string;
    Response: string;
    Error?: string;
}

export interface MovieResults {
    Title: string;
    Year: string;
    imdbID: string;
    Type: string;
    Poster: string;
}
