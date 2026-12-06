console.log("welcome");

// Movie Data

let movies = [
    {
    title: "John Wick",
    genre: "Thriller",
    year: "2014",
    rating: "7.4",
    picture:"assets/John-wick.jpeg",
    isWatched: true,
    isFavorite: true,
},
{
    title: "The Maze Runner",
    genre: "sci-fic",
    year: "2014",
    rating: "6.8",
    picture: "assets/The Maze Runner.jpeg",
    isWatched: true,
    isFavorite: true,
},
{
    title: "Wolf",
    genre: "Action",
    year: "2018",
    rating: "-",
    picture: "assets/Wolf.jpeg",
    isWatched: false,
    isFavorite: false,
},
{
    title: "Titanic",
    genre: "drama",
    year: "1997",
    rating: "7.9",
    picture: "assets/Titanic.jpeg",
    isWatched: true,
    isFavorite: true,
},
{
    title: "The Butterfly's Dream", 
    genre: "Historical Drama",
    year: "2013",
    rating: "6.8",
    picture: "assets/The Butterfly's Dream.jpeg",
    isWatched: false,
    isFavorite: false,
},
{
    title: "The Mountain ||",
    genre: "War",
    year: "2016",
    rating: "8.1",
    picture: "assets/The Mountain ||.jpeg",
    isWatched: false,
    isFavorite: false,

},
{
    title: "Athena A.I",
    genre: "Sci-fic",
    year: "2026",
    rating: "null",
    picture: "assets/Athena.jpeg",
    isWatched: false,
    isFavorite: false,
},
{
    title: "Coyote vs Acme",
    genre: "Comedy",
    year: "2026",
    rating: "6.2",
    picture: "assets/Coyote vs Acme.jpeg",
    isWatched: false,
    isFavorite: false,
},
{
    title: "Mercy",
    genre: "Sci-fic",
    year: "2026",
    rating: "6.3",
    picture: "assets/Mercy.jpeg",
    isWatched: false,
    isFavorite: false,
},
{
    title: "Mortal Kombat",
    genre: "Adventure",
    year: "2026",
    rating: "5.8",
    picture: "assets/Mortal Kombat ||.jpeg",
    isWatched: false,
    isFavorite: false,
},
{
    title: "SuperGirl",
    genre: "Fantasy",
    year: "2026",
    rating: "5.9",
    picture: "assets/SuperGirl.jpeg",
    isWatched: false,
    isFavorite: false,
},
{
    title: "The Super Mario Galaxy",
    genre: "Animation",
    year: "2026",
    rating: "7/10",
    picture: "assets/The Super Mario Galaxy.jpeg",
    isWatched: false,
    isFavorite: false,
},
]

console.log(movies[0].title);
console.log(movies[0].genre);
console.log(movies[0].year);
console.log(movies[0].rating);
console.log(movies[0].picture);
console.log(movies[0].isWatched);
console.log(movies[0].isFavorite);

console.log(movies[1].title);
console.log(movies[1].genre);
console.log(movies[1].year);
console.log(movies[1].rating);
console.log(movies[1].picture);
console.log(movies[1].isWatched);
console.log(movies[1].isFavorite);

//1. Theme toggle
const themeButton = document.getElementById("themeToggle");
themeButton.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")) {
        themeButton.textContent = "Light Mode";
    } else {
        themeButton.textContent = "Dark Mode"
    }
});

// 2. My List Filters Watched, watch later Toggles //

const myListFilters = document.querySelectorAll(
    "#my-list .filter-btn"
);

myListFilters.forEach(function(button) {

    button.addEventListener("click", function() {

        const selected = button.dataset.filter.toLowerCase();

        // Change active button
        myListFilters.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        // Find movie cards
        const movies = document.querySelectorAll(
            "#myListMovies .movie-card"
        );

        movies.forEach(function(movie) {

            const status = movie.dataset.status;
            const favorite = movie.dataset.favorite;

            if (selected === "all") {
                movie.hidden = false;
            }

            else if (selected === "to-watch") {
                movie.hidden = status !== "watch-later";
            }

            else if (selected === "watched") {
                movie.hidden = status !== "watched";
            }

            else if (selected === "favorites") {
                movie.hidden = favorite !== "yes";
            }

        });

    });

});


// Watched and watch later Buttons Toggle //

const watchButtons = document.querySelectorAll(
    ".status-btn"
);

watchButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const movie = button.closest(".movie-card");

        if (movie.dataset.status === "watched") {
            movie.dataset.status = "watch-later";
            button.textContent = "Watch Later";
        } else {
            movie.dataset.status = "watched";
            button.textContent = "Watched";
        }
      
        updateMovieData(movie);
    });

});


//3. Favorite Toggle 

const favoriteButtons = document.querySelectorAll(".heart-icon");

favoriteButtons.forEach(function(heart) {

    heart.addEventListener("click", function () {

    const movie = heart.closest(".movie-card");

    if (movie.dataset.favorite === "yes") {
        movie.dataset.favorite = "no";
        heart.textContent = "♡";   
    
    } else {
        movie.dataset.favorite = "yes";
        heart.textContent = "♥";
    }
    updateMovieData(movie);
    });
});


// 4.Display Movie Cards Dynamically //

// 1. Find the Explore movie container
const movieContainer = document.getElementById("ExploreMovieCards");

// 2. Create a function
function displayCards() {

    movieContainer.innerHTML = "";

    // 3. Go through every movie
        movies.forEach(function(movie, index) {

        // Create a movie card

// Create card overlay
const overlay = document.createElement("div");
overlay.className = "card-overlay";

        const card = document.createElement("div");
        card.className = "movie-card";
        card.dataset.index = index;

card.dataset.status = movie.isWatched ? "watched" : "watch-later";
card.dataset.favorite = movie.isFavorite ? "yes" : "no";


        // Create movie poster
        const poster = document.createElement("img");
        poster.src = movie.picture;
        poster.alt = movie.title;

        // Create movie information box
        const details = document.createElement("div");
        details.className = "movie-details";

        // Create movie title
        const title = document.createElement("h3");
        title.textContent = movie.title;

        // Create genre and year
        const info = document.createElement("p");
        info.textContent = movie.genre + " • " + movie.year;

        // Create rating
        const rating = document.createElement("p");
        rating.textContent = "⭐ " + movie.rating;


/* Create Heart Icon */
const heart = document.createElement("span");
heart.className = "heart-icon";
heart.textContent = movie.isFavorite ? "❤️" : "♡";

/* Create Icons Container */
const icons = document.createElement("div");
icons.className = "card-icons";
icons.appendChild(heart);

/* Create Watch Button */
const watchButton = document.createElement("button");
watchButton.className = "status-btn";
watchButton.textContent = movie.isWatched
    ? "Watched"
    : "Watch Later";

        
/* Add Movie Information */
details.appendChild(title);
details.appendChild(info);
details.appendChild(rating);

/* Add Poster */
card.appendChild(poster);

/* Add Overlay Elements */
overlay.appendChild(icons);
overlay.appendChild(details);
overlay.appendChild(watchButton);

/* Add Overlay to Card */
card.appendChild(overlay);


        // Display card on the page
        movieContainer.appendChild(card);

    });

}
// Run the function
displayCards();


/* Explore Movie Buttons */

movieContainer.addEventListener("click", function(event) {

    console.log("Explore clicked:", event.target);

    const heart = event.target.closest(".heart-icon");
    const watchButton = event.target.closest(".status-btn");

    if (!heart && !watchButton) {
        return;
    }
    event.stopPropagation();
    const card = event.target.closest(".movie-card");

    if (!card) {
        return;
    }

    const index = Number(card.dataset.index);
    const movie = movies[index];

    if (!movie) {
        return;
    }

    // Favorite Button
    if (heart) {
        movie.isFavorite = !movie.isFavorite;

        card.dataset.favorite =
            movie.isFavorite ? "yes" : "no";

        heart.textContent =
            movie.isFavorite ? "❤️" : "♡";
    }

    // Watched Button
    if (watchButton) {
        movie.isWatched = !movie.isWatched;

        card.dataset.status =
            movie.isWatched ? "watched" : "watch-later";

        watchButton.textContent =
            movie.isWatched ? "Watched" : "Watch Later";
    }

    displayStats();
showFavorites();

});


/* Display Stats */

function displayStats() {


console.log("Display Stats is running!");
console.log("Movie array:", Array.isArray(movies));


    let total = movies.length;
    let watched = 0;
    let favorites = 0;
    let watchLater = 0;

    movies.forEach(function(movie) {

        if (movie.isWatched === true) {
            watched++;
        } else {
            watchLater++;
        }

        if (movie.isFavorite === true) {
            favorites++;
        }
    });

    const stats = document.querySelectorAll(
        "#dashboard .stat-card h2"

    );
     console.log("Stats found:", stats.length);

    stats[0].textContent = total;
    stats[1].textContent = watched;
    stats[2].textContent = favorites;
    stats[3].textContent = watchLater;

}

displayStats();

/* Connect Dashboard Cards to Movie Data */

function updateMovieData(card) {

    const title = card.querySelector("h3").textContent.trim();

    const movie = movies.find(function(item) {
        return item.title.toLowerCase() === title.toLowerCase();
    });

    if (!movie) {
        console.warn("Movie not found:", title);
        return;
    }

    movie.isWatched = card.dataset.status === "watched";
    movie.isFavorite = card.dataset.favorite === "yes";

    syncMovieCards(movie);

    displayStats();
    showFavorites();
}

function syncMovieCards(movie) {

    document.querySelectorAll(".movie-card").forEach(function(item) {

        const heading = item.querySelector("h3");

        if (!heading) return;

        if (heading.textContent.trim().toLowerCase() !==
            movie.title.toLowerCase()) return;

        item.dataset.status =
            movie.isWatched ? "watched" : "watch-later";

        item.dataset.favorite =
            movie.isFavorite ? "yes" : "no";

        const heart = item.querySelector(".heart-icon");
        const button = item.querySelector(".status-btn");

        if (heart) {
            heart.textContent = movie.isFavorite ? "❤️" : "♡";
        }

        if (button) {
            button.textContent = movie.isWatched
                ? "Watched" : "Watch Later";
        }
    });
}

 
// 6.Sidebar Navigation Buttons //

const navButtons = document.querySelectorAll(".nav-btn");
const pages = document.querySelectorAll(".page");

navButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const pageName = button.dataset.page;

        pages.forEach(function(page) {
            page.hidden = true;
            page.classList.remove("active");
        });

        const selectedPage = document.getElementById(pageName);

        if (selectedPage) {
            selectedPage.hidden = false;
            selectedPage.classList.add("active");
        }

        navButtons.forEach(function(nav) {
            nav.classList.remove("active");
        });

        button.classList.add("active");

    });

});


//In my list 

const myListPage = document.getElementById("myListMovies");
const myMovies = document.querySelectorAll("#mylistpreview .movie-card");
myMovies.forEach(function(movie) {
    
    const movieCopy = movie.cloneNode(true);

    myListPage.appendChild(movieCopy);
});


//Favorite page
const favoritePage = document.getElementById("FavoriteList");

function showFavorites() {

    favoritePage.innerHTML = "";

const favoriteMovies = document.querySelectorAll(
    "#mylistpreview .movie-card[data-favorite='yes'], #exploreMovies .movie-card[data-favorite='yes']"
);

favoriteMovies.forEach(function(movie) {

    const movieCopy = movie.cloneNode(true);
    movieCopy.hidden = false;

    favoritePage.appendChild(movieCopy);
});
}

showFavorites();


/* Favorites Page Buttons */

favoritePage.addEventListener("click", function(event) {

    const heart = event.target.closest(".heart-icon");
    const button = event.target.closest(".status-btn");

    if (!heart && !button) {
        return;
    }

    const card = event.target.closest(".movie-card");

    if (!card) {
        return;
    }

    // Heart button
    if (heart) {
        card.dataset.favorite =
            card.dataset.favorite === "yes" ? "no" : "yes";
    }

    // Watch button
    if (button) {
        card.dataset.status =
            card.dataset.status === "watched"
                ? "watch-later"
                : "watched";
    }

    // Connect with Dashboard, My List and Statistics
    updateMovieData(card);

});


/* My List section Watch and Favorite Buttons */

myListPage.addEventListener("click", function(event) {

    const button = event.target.closest(".status-btn");
    const heart = event.target.closest(".heart-icon");

    if (!button && !heart) {
        return;
    }

    const movie = event.target.closest(".movie-card");

    if (!movie) {
        return;
    }

    if (button) {

        if (movie.dataset.status === "watched") {
            movie.dataset.status = "watch-later";
            button.textContent = "Watch Later";
        } else {
            movie.dataset.status = "watched";
            button.textContent = "Watched";
        }

    }

    if (heart) {

        if (movie.dataset.favorite === "yes") {
            movie.dataset.favorite = "no";
            heart.textContent = "♡";
        } else {
            movie.dataset.favorite = "yes";
            heart.textContent = "❤️";
        }

    }
  
updateMovieData(movie);

});


/* ===== DASHBOARD MOVIE FILTERS ===== */

const dashboardFilters = document.querySelectorAll(
    "#dashboard .filter-btn"
);

dashboardFilters.forEach(function(button) {

    button.addEventListener("click", function() {

        // Find selected button
        const selected = button.textContent.trim().toLowerCase();

        // Remove active from all buttons
        dashboardFilters.forEach(function(btn) {
            btn.classList.remove("active");
        });

        // Highlight clicked button
        button.classList.add("active");

        // Find Dashboard movie cards
        const movies = document.querySelectorAll(
            "#mylistpreview .movie-card"
        );

        movies.forEach(function(movie) {

            const status = movie.dataset.status;
            const favorite = movie.dataset.favorite;

            if (selected === "all") {
                movie.hidden = false;
            }

            else if (selected === "watched") {
                movie.hidden = status !== "watched";
            }

            else if (selected === "favorites") {
                movie.hidden = favorite !== "yes";
            }

            else if (selected === "watch later") {
                movie.hidden = status !== "watch-later";
            }

        });

    });

});

//Add movie form 

const addMovieForm = document.getElementById("addMovieform");

addMovieForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const newMovie = {
        title: document.getElementById("movieTittle").value,
        year: Number(document.getElementById("movieyear").value),
        genre: document.getElementById("movieGenre").value,
        rating: Number(document.getElementById("movieRating").value),
        plot: document.getElementById("movieplot").value,
        picture: document.getElementById("movieposter").value.trim(),
        isWatched: false,
        isFavorite: false
    };

    movies.push(newMovie);

    displayCards();
    displayStats();

    addMovieForm.reset();

    document.getElementById("formMessage").textContent =
        "Movie added successfully!";

});