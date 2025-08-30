import db from "#db/client";

/** @returns all movies in the database */
export async function getMovies() {
  const sql = `
  SELECT *
  FROM movies
  `;
  const { rows: movies } = await db.query(sql);
  return movies;
}

/** @returns the movie created according to the provided details */
export async function createMovie({ name, releaseDate, runningTime }) {
  const text =
    "INSERT INTO movies(name, release_date, running_time) VALUES ($1, $2, $3) RETURNING *";
  const values = [name, releaseDate, runningTime];
  const res = await db.query(text, values);
}

// === Part 2 ===

/**
 * @returns the movie with the given id
 * @returns undefined if movie with the given id does not exist
 */
export async function getMovie(id) {
  const query = {
    name: "fetch-movie",
    text: "SELECT * FROM movies WHERE id = $1",
    values: [],
  };
  const res = await db.query(query);
  console.log(res.rows[0]);
}

/**
 * @returns the updated movie with the given id
 *
 * @returns undefined if movie with the given id does not exist
 */
export async function updateMovie({ id, name, releaseDate, runningTime }) {
  const query = {
    name: "update-movie",
    text: `UPDATE movies SET name = ${name},
      release_date = ${releaseDate}, running_time = ${runningTime} WHERE id = $1 RETURNING *`,
    values: [],
  };
  const res = await db.query(query);
}

/**
 * @returns the deleted movie with the given id
 * @returns undefined if movie with the given id does not exist
 */
export async function deleteMovie(id) {
  const query = {
    name: "delete-movie",
    text: `DELETE FROM movies WHERE id = $1 RETURNING *`,
    values: [],
  };

  const res = await db.query(query);
}
