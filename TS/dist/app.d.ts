import { Movie } from "./Movie";
export declare class Cinema {
    private movies;
    private totalRevenue;
    addMovie(movie: Movie): void;
    getMovies(): Movie[];
    findMovie(id: number): Movie | undefined;
    getMoviesByGenre(genre: string): Movie[];
    bookTicket(movieId: number, quantity: number): boolean;
    getTotalRevenue(): number;
}
//# sourceMappingURL=app.d.ts.map