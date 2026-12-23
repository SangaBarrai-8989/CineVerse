# Project Plan: CineVerse Movie Tracker

**Project Name:** CineVerse – Your Movie Universe

**Project Type:** Movie Tracking Website

**Technologies:** HTML, CSS, JavaScript

## 1. Project Introduction
CineVerse is a movie tracking website that helps users organize their favorite movies, track watched movies, and create a watch-later list.

## 2. Project Objectives
- Create a user-friendly movie tracking website.
- Allow users to mark movies as watched.
- Allow users to add movies to Favorites.
- Help users organize movies they want to watch later.
- Display movie information and statistics.

## 3. Main Features

**Dashboard**
- Display movie statistics.
- Show the movie collection.
- Filter movies by category.

**My List**
- View collected movies.
- Manage watched and unwatched movies.
- Organize favorite movies.

**Favorites**
- Display favorite movies.
- Add or remove movies from Favorites.

**Explore Movies**
- Discover movies.
- View movie posters, genres, years, and ratings.
- Add movies to the collection.

**Settings**
- Switch between Dark Mode and Light Mode.

## 4. Technologies Used
- **HTML:** Website structure
- **CSS:** Website design and layout
- **JavaScript:** Website functionality and interactions

## 5. Project Development Plan

| Phase | Activities |
|---|---|
| Phase 1 | Plan the website structure and features |
| Phase 2 | Create the HTML pages and sections |
| Phase 3 | Design the interface using CSS |
| Phase 4 | Add movie data and JavaScript functionality |
| Phase 5 | Implement Favorites, Watched, and Watch Later |
| Phase 6 | Test features and fix errors |
| Phase 7 | Upload the completed project to GitHub |

## 6. Challenges
- Synchronizing movie information between sections.
- Making Favorites work correctly.
- Updating movie statistics.
- Managing dynamically generated movie cards.

## 7. Expected Outcome
A functional and responsive movie tracking website where users can explore movies, manage their collections, and organize favorite and watched movies.

## 8. Future Improvements
- Save movie preferences using localStorage.
- Add more movies.
- Improve movie search functionality.
- Connect the website to a movie database API.

## 9. Conclusion
CineVerse aims to make movie tracking simple, organized, and enjoyable while demonstrating practical skills in HTML, CSS, and JavaScript.

## TMDB API and Data Transformation

CineVerse uses the TMDB API to display popular movies and search for movies by title.
Both endpoints return movie objects in the `results` array. In my Console test,
both requests returned HTTP status `200` and 20 movies on the first page.

### 1. Popular Movies

Endpoint: `GET https://api.themoviedb.org/3/movie/popular`

Shortened example response:

```json
{
  "page": 1,
  "results": [
    {
      "title": "Example Adventure",
      "genre_ids": [12],
      "release_date": "2026-06-18",
      "vote_average": 7.64,
      "vote_count": 230,
      "poster_path": "/adventure.jpg",
      "overview": "A pilot searches for a missing crew."
    }
  ]
}
```

### 2. Search Movies

Endpoint: `GET https://api.themoviedb.org/3/search/movie?query=Titanic`

The `query` parameter contains the title or phrase entered by the user.

Shortened example response:

```json
{
  "page": 1,
  "results": [
    {
      "title": "Titanic",
      "genre_ids": [18, 10749],
      "release_date": "1997-12-19",
      "vote_average": 7.9,
      "vote_count": 100,
      "poster_path": null,
      "overview": "Two passengers meet aboard the Titanic."
    }
  ]
}
```

### CineVerse Movie Object

Both endpoints are converted to the same structure. Here is the transformed
object for the Popular Movies example:

```js
{
  title: "Example Adventure",
  genre: "Adventure",
  year: "2026",
  rating: "7.6",
  picture: "https://image.tmdb.org/t/p/w500/adventure.jpg",
  plot: "A pilot searches for a missing crew.",
  isWatched: false,
  isFavorite: false
}
```

The Search Movies example becomes:

```js
{
  title: "Titanic",
  genre: "Drama, Romance",
  year: "1997",
  rating: "7.9",
  picture: "",
  plot: "Two passengers meet aboard the Titanic.",
  isWatched: false,
  isFavorite: false
}
```

### CineVerse Movie Object

CineVerse converts the movie information received from TMDB into JavaScript objects that follow the website's movie data structure.

For example, a transformed Popular Movies object looks like this:

```js
{
    tmdbId: 123,
    title: "Example Adventure",
    genre: "Adventure",
    year: "2026",
    rating: "7.6",
    plot: "A pilot searches for a missing crew.",
    backdrop: "https://image.tmdb.org/t/p/w1280/backdrop.jpg",
    picture: "https://image.tmdb.org/t/p/w500/adventure.jpg",
    isWatched: false,
    isFavorite: false
}
```

The Search Movies feature creates a similar object, containing the movie ID, title, genre, year, rating, plot, poster URL, and default watched and favorite values.

### How the Data Transformation Works

| TMDB field | CineVerse field | Transformation |
|---|---|---|
| `id` | `tmdbId` | Stores the TMDB movie ID. |
| `title` | `title` | Copies the movie title. |
| `genre_ids` | `genre` | Converts genre IDs into readable names using the `genresById` Map. Names are joined using `/`. |
| `release_date` | `year` | Extracts the first four characters. Uses `TBA` if unavailable. |
| `vote_average`, `vote_count` | `rating` | Formats the rating to one decimal place when votes exist. Otherwise, uses an empty string. |
| `overview` | `plot` | Copies the movie summary. Uses an empty string if unavailable. |
| `poster_path` | `picture` | Adds the TMDB image base URL to the poster path. Uses an empty string if unavailable. |
| `backdrop_path` | `backdrop` | Creates a larger background image URL. Currently included in Popular Movies and Featured Movies. |

CineVerse also initializes two properties:

- `isWatched: false` – marks a newly loaded movie as not watched.
- `isFavorite: false` – marks a newly loaded movie as not a favorite.

### Displaying Movie Data

The Popular Movies feature passes its transformed movie objects to the existing `displayCards()` function. This function generates the HTML for the movie cards.

The Search Movies feature currently creates its result cards separately using JavaScript DOM methods.

Both features retrieve their information from TMDB, but their data transformation and display processes have not yet been combined into one reusable function.

### Future Improvement: Reusable Data Transformation

A planned improvement is to introduce a reusable `cleanMovieData()` function.

This function will standardize movie information received from both TMDB endpoints. It will reduce duplicated code and allow both Popular Movies and Search Movies to use the same movie structure and existing `displayCards()` function.

The intended workflow will be:

**Fetch API Data → Clean Movie Data → Display Movie Cards**