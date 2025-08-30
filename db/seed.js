import db from "#db/client";
import { createMovie, getMovie, getMovies } from "./queries/movies.js";

await db.connect();
const movielist = [
  {
    name: "The Empire Strikes Back",
    releaseDate: "05/17/1980",
    runningTime: "124",
  },
  {
    name: "Night of the Living Dead",
    releaseDate: "10/01/1968",
    runningTime: "96",
  },
  {
    name: "1984",
    releaseDate: "10/10/1984",
    runningTime: "113",
  },
  {
    name: "V for Vendetta",
    releaseDate: "12/11/2005",
    runningTime: "132",
  },
  {
    name: "The Simpsons Movie",
    releaseDate: "07/21/2007",
    runningTime: "87",
  },
];

const seedMovies = async () => {
  movielist.forEach((movie) => {
    console.log(movie);
    createMovie(movie.name, movie.releaseDate, movie.runningTime);
  });
};
await seedMovies();
await db.end();
console.log("🌱 Database seeded.");
