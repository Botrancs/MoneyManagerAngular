"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Cinema = void 0;
class Cinema {
    movies = [];
    totalRevenue = 0;
    addMovie(movie) {
        let existingMovie = this.movies.find(m => m.id === movie.id);
        if (!existingMovie) {
            this.movies.push(movie);
        }
    }
    getMovies() {
        return this.movies;
    }
    findMovie(id) {
        return this.movies.find(m => m.id === id);
    }
    getMoviesByGenre(genre) {
        return this.movies.filter(m => m.genre.toLowerCase() === genre.toLowerCase());
    }
    bookTicket(movieId, quantity) {
        let movie = this.findMovie(movieId);
        if (movie && movie.availableSeats >= quantity && quantity > 0 && Number.isInteger(quantity)) {
            movie.availableSeats -= quantity;
            this.totalRevenue += movie.ticketPrice * quantity;
            return true;
        }
        return false;
    }
    getTotalRevenue() {
        return this.totalRevenue;
    }
}
exports.Cinema = Cinema;
const cinema = new Cinema();
cinema.addMovie({ id: 1, title: "Avatar", genre: "Sci-Fi", ticketPrice: 2500, availableSeats: 50 });
cinema.addMovie({ id: 2, title: "Titanic", genre: "Dráma", ticketPrice: 2000, availableSeats: 40 });
cinema.addMovie({ id: 3, title: "Interstellar", genre: "Sci-Fi", ticketPrice: 2800, availableSeats: 30 });
cinema.addMovie({ id: 4, title: "Másnaposok", genre: "Vígjáték", ticketPrice: 2200, availableSeats: 25 });
cinema.addMovie({ id: 5, title: "Eredet", genre: "Sci-Fi", ticketPrice: 2600, availableSeats: 35 });
console.log(cinema.getMovies());
console.log(cinema.findMovie(3));
console.log(cinema.getMoviesByGenre("Sci-Fi"));
console.log(cinema.bookTicket(1, 3));
console.log(cinema.bookTicket(3, 5));
console.log(cinema.bookTicket(2, 100));
console.table(cinema.getMovies());
console.log("Összes bevitel: " + cinema.getTotalRevenue(), "Ft");
//# sourceMappingURL=app.js.map