console.log("welcome");

// Movie Data

let movies = [
    {
    title: "John Wick",
    genre: "Thriller",
    year: "2014",
    rating: "7.4",
    picture: "assets/John%20wick.jpeg",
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

function updateCvThemeButton() {
    const isDark = document.body.classList.contains("dark");
    const label = isDark ? "Switch to light mode" : "Switch to dark mode";

    themeButton.textContent = isDark ? "☀️" : "🌙";
    themeButton.setAttribute("aria-label", label);
    themeButton.title = label;
}

themeButton.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    updateCvThemeButton();
});

updateCvThemeButton();

function showCvListNotification(movie, added) {
    const text = added
        ? `${movie.title} added to My List.`
        : `${movie.title} removed from My List.`;

    const item = document.createElement("li");
    item.textContent = text;

    const list = document.getElementById("cvNotificationsList");
    list.prepend(item);
    if (list.children.length > 8) list.lastElementChild.remove();

    document.getElementById("cvNotificationsEmpty").hidden = true;
    document.getElementById("cvNotificationStatus").textContent = text;
}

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


// 4.Display Movie Cards //

// 1. Find the Explore movie container
const addedMoviesKey = "cineverse.addedMovies";
let addedMovies = [];

try {
    const savedMovies = JSON.parse(localStorage.getItem(addedMoviesKey));

    if (Array.isArray(savedMovies)) {
        addedMovies = savedMovies;
        movies.push(...addedMovies);
    }
} catch (error) {
    console.warn("Could not load saved movies:", error);
}

// Restore movies saved from search so they appear in My List after refresh.
const searchSavedMoviesKey = "cineverse.searchSavedMovies";
const searchSavedMovies = new Map();

try {
    const saved = JSON.parse(localStorage.getItem(searchSavedMoviesKey) || "[]");

    for (const movie of Array.isArray(saved) ? saved : []) {
        if (typeof movie?.title !== "string") continue;

        const key = myListMovieKey(movie);
        searchSavedMovies.set(key, movie);

        if (!movies.some(item => myListMovieKey(item) === key)) {
            movies.push(movie);
        }
    }
} catch (error) {
    console.warn("Could not restore saved search movies:", error);
}

const myListStorageKey = "cineverse.myList";

function myListMovieKey(movie) {
    return JSON.stringify([
        movie.title.trim().toLowerCase(),
        String(movie.year ?? "")
    ]);
}

function findMovieForListCard(card) {
    if (card.hasAttribute("data-index")) {
        return movies[Number(card.dataset.index)];
    }

    const title = card.querySelector("h3")?.textContent.trim().toLowerCase();
    return movies.find(movie => movie.title.trim().toLowerCase() === title);
}

function loadMyListKeys() {
    try {
        const savedKeys = JSON.parse(localStorage.getItem(myListStorageKey));

        if (Array.isArray(savedKeys)) {
            return new Set(savedKeys);
        }
    } catch (error) {
        console.warn("Could not load My List:", error);
    }

    const starterCards = document.querySelectorAll("#mylistpreview .movie-card");
    const keys = Array.from(starterCards, findMovieForListCard)
        .filter(Boolean)
        .map(myListMovieKey);

    return new Set(keys);
}

const myListMovieKeys = loadMyListKeys();

function updateMyListButton(button, movie) {
    button.textContent = myListMovieKeys.has(myListMovieKey(movie))
        ? "Remove from My List"
        : "Add to My List";
}

const movieContainer = document.getElementById("ExploreMovieCards");

// 2. Create a function
function displayCards(movieList) {

   const cards = [];

    // 3. Go through every movie
        movieList.forEach(function(movie, index) {

        // Create a movie card

// Create card overlay
const overlay = document.createElement("div");
overlay.className = "card-overlay";

        const card = document.createElement("div");
        card.className = "movie-card";
       card.dataset.index = movies.indexOf(movie);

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
        info.className = "movie-meta";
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
info.className = "movie-card-badges";
info.replaceChildren();

const score = Number.parseFloat(movie.rating);

const badgeLabels = [
    movie.genre || "Genre unknown",
    movie.year || "Year TBA",
    Number.isFinite(score) ? `★ ${score.toFixed(1)}/10` : "Not rated"
];

for (const label of badgeLabels) {
    const badge = document.createElement("span");
    badge.textContent = label;
    info.appendChild(badge);
}

details.appendChild(info);
info.append(" • ", rating.textContent);

/* Add Poster */
card.appendChild(poster);

/* Add Overlay Elements */
overlay.appendChild(icons);
overlay.appendChild(details);
overlay.appendChild(watchButton);

/* Add Overlay to Card */
card.appendChild(overlay);
addMovieDetailsButton(card);

// Add the rating badge before saving the card HTML.
const posterScore = Number.parseFloat(movie.rating);

if (Number.isFinite(posterScore)) {
    const posterRating = document.createElement("span");
    posterRating.className = "poster-rating-badge";
    posterRating.textContent = `⭐ ${posterScore.toFixed(1)}`;
    overlay.appendChild(posterRating);
}
        // Display card on the page
       cards.push(card.outerHTML)

    });
    return cards.join("");
}
// Run the function
movieContainer.innerHTML = displayCards(addedMovies);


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

function renderMyList() {
    const savedMovies = movies.filter(movie =>
        myListMovieKeys.has(myListMovieKey(movie))
    );

    myListPage.innerHTML = displayCards(savedMovies);
    document.querySelector("#my-list .filter-btn.active")?.click();
}

renderMyList();

document.addEventListener("click", function (event) {
    const button = event.target.closest(".my-list-toggle");
    if (!button) return;

    const card = button.closest(".movie-card");
    if (!card) return;

    const movie = findMovieForListCard(card);
    if (!movie) return;

    const key = myListMovieKey(movie);

    if (myListMovieKeys.has(key)) {
        myListMovieKeys.delete(key);
    } else {
        myListMovieKeys.add(key);
    }

    try {
        localStorage.setItem(
            myListStorageKey,
            JSON.stringify([...myListMovieKeys])
        );
    } catch (error) {
        console.warn("Could not save My List:", error);
    }

    renderMyList();
    showCvListNotification(movie, myListMovieKeys.has(key));

    document.querySelectorAll(".my-list-toggle").forEach(function (listButton) {
        const cardMovie = findMovieForListCard(listButton.closest(".movie-card"));

        if (cardMovie && myListMovieKey(cardMovie) === key) {
            updateMyListButton(listButton, cardMovie);
        }
    });
});

//Favorite page
const favoritePage = document.getElementById("FavoriteList");

function showFavorites() {
    const favoriteMovies = movies.filter(movie => movie.isFavorite);
    favoritePage.innerHTML = displayCards(favoriteMovies);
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
        title: document.getElementById("movieTitle").value,
        year: Number(document.getElementById("movieYear").value),
        genre: document.getElementById("movieGenre").value,
        rating: Number(document.getElementById("movieRating").value),
        plot: document.getElementById("movieplot").value,
        picture: document.getElementById("movieposter").value.trim(),
        isWatched: false,
        isFavorite: false
    };

    movies.push(newMovie);
    addedMovies.push(newMovie);

try {
    localStorage.setItem(addedMoviesKey, JSON.stringify(addedMovies));
} catch (error) {
    console.warn("Could not save the movie:", error);
}
   movieContainer.innerHTML = displayCards(addedMovies);

    addMovieForm.reset();

    document.getElementById("formMessage").textContent =
        "Movie added successfully!";

});

//Dialog
const starterMoviePlots = new Map([
    ["john wick", `John Wick leaves his life as a hitman behind.
After his wife dies, a puppy she arranged for him arrives at his home.
One night, thieves break in, steal his car, and kill the puppy.
John returns to the criminal world to track them down.
The thief's father, a crime boss, realizes who his son has provoked.`],

    ["the maze runner", `Thomas wakes up with no memory in a place called the Glade.
A group of boys lives there, surrounded by a giant maze.
Every day, runners enter the maze to search for an escape.
When a girl arrives unexpectedly, life in the Glade begins to change.
Thomas and the others must decide whether to risk entering the maze together.`],

    ["wolf", `A Turkish special operations unit is called into action during an attempted coup.
As events unfold, the team faces danger in the streets.
The officers must make quick decisions while the situation changes around them.
Their duty puts their training and trust in one another to the test.
They must find a way through the chaos before the night is over.`],

    ["titanic", `Rose boards the Titanic with her mother and the man she is expected to marry.
On the ship, she meets Jack, a young artist traveling in third class.
Their friendship grows as Jack introduces Rose to a different way of life.
Then the Titanic strikes an iceberg in the North Atlantic.
As the ship begins to sink, Jack and Rose struggle to stay together and survive.`],

    ["the butterfly's dream", `Two young poets live in a Turkish mining town during the 1940s.
They dream of having their poems published and reaching readers beyond the town.
When they meet a young woman named Suzan, she inspires a friendly rivalry.
Illness and financial hardship threaten the future they imagine.
Both friends turn to poetry as they face love, loss, and uncertainty.`],

    ["the mountain ||", `A Turkish special forces team is sent to rescue a journalist.
The mission takes the soldiers into territory controlled by hostile forces.
Finding the journalist is only the first part of their assignment.
The team must also plan a way back while danger closes in.
Along the way, the soldiers face tough choices about whom they can protect.`],

    // Fictional example for an unverified title.
    ["athena a.i", `A young engineer builds an artificial intelligence system named Athena.
One day, Athena begins asking questions its creator never expected.
The engineer notices that the system can make decisions on its own.
As Athena gains access to more information, its choices become harder to predict.
The engineer must decide whether to shut it down or give it a chance to explain itself.`],

    ["coyote vs acme", `Wile E. Coyote has spent years buying gadgets to catch the Road Runner.
The gadgets keep failing, and the Coyote decides he has had enough.
He hires a lawyer and takes the Acme company to court.
Together, they try to show how Acme's products have harmed him.
The courtroom becomes the site of the Coyote's most unusual battle yet.`],

    ["mercy", `A detective is accused of murdering his wife.
His case is heard by an artificial intelligence judge.
The court gives him a short time to prove his innocence.
He examines the evidence and searches for clues about what happened.
Every new discovery matters as the deadline for the verdict gets closer.`],

    ["mortal kombat", `Johnny Cage is a movie star drawn into a real battle.
He joins a group of fighters defending Earthrealm.
Their opponents serve Shao Kahn, who wants to take control of their world.
Johnny must put his fighting skills to the test against dangerous opponents.
The team's survival depends on what happens in the tournament.`],

    ["supergirl", `Kara Zor-El travels through space far from Earth.
A ruthless enemy strikes close to home and changes the course of her journey.
Kara joins forces with an unlikely companion.
Together, they cross unfamiliar worlds in pursuit of the person responsible.
Along the way, Kara must decide what justice means to her.`],

    ["the super mario galaxy", `Mario and Luigi have made a home in the Mushroom Kingdom.
They meet Yoshi while preparations are underway for Princess Peach's birthday.
A call for help sends the group on a journey through space.
They encounter Rosalina and face the threat posed by Bowser Jr.
The brothers must work together as their adventure takes them to new worlds.`]
]);

function addMovieDetailsButton(card) {
    const title = card.querySelector("h3");
    if (!title || card.querySelector(".movie-open-details")) return;

    const detailsButton = document.createElement("button");
    detailsButton.type = "button";
    detailsButton.className = "movie-open-details";
    detailsButton.textContent = "Details";
    detailsButton.setAttribute("aria-haspopup", "dialog");
    detailsButton.setAttribute("aria-label", "Details for " + title.textContent.trim());

    const actions = document.createElement("div");
    actions.style.display = "flex";
    actions.style.flexWrap = "wrap";
    actions.style.gap = "0.4rem";
    actions.append(detailsButton);

    const movie = findMovieForListCard(card);

    if (movie) {
        const listButton = document.createElement("button");
        listButton.type = "button";
        listButton.className = "my-list-toggle";
        updateMyListButton(listButton, movie);
        actions.append(listButton);
    }

    title.parentElement.append(actions);
}

document.querySelectorAll(".movie-card").forEach(addMovieDetailsButton);

const movieDetailsDialog = document.getElementById("moviedialog");
const movieDetailsPoster = document.getElementById("detailPoster");
const moviePosterFallback = document.getElementById("posterFallback");

movieDetailsPoster.addEventListener("error", () => {
    movieDetailsPoster.hidden = true;
    moviePosterFallback.hidden = false;
});

document.addEventListener("click", event => {
    const card = event.target.closest(".movie-card");
    if (!card) return;

    const control = event.target.closest("button, a, .heart-icon");
    if (control && !control.matches(".movie-open-details")) return;

    const cardTitle = card.querySelector("h3")?.textContent.trim().toLowerCase();

    const movie = card.hasAttribute("data-index")
        ? movies[Number(card.dataset.index)]
        : movies.find(item => item.title.trim().toLowerCase() === cardTitle);
     
            openMovieDetails(movie, card);
});

function openMovieDetails(movie, card) {
    if (!movie || movieDetailsDialog.open) return;

    const titleKey = movie.title.trim().toLowerCase();
    const rating = Number.parseFloat(movie.rating);

    document.getElementById("detailTitle").textContent = movie.title;
    document.getElementById("detailGenre").textContent = movie.genre || "Genre unknown";
    document.getElementById("detailYear").textContent = movie.year || "Year unknown";
    document.getElementById("detailMovieRating").textContent =
        Number.isFinite(rating) ? rating + "/10" : "Not rated";

    document.getElementById("detailplot").textContent =
        movie.plot?.trim() || starterMoviePlots.get(titleKey) || "No summary available.";

   const poster = movie.picture || card?.querySelector("img")?.getAttribute("src");
    movieDetailsPoster.hidden = !poster;
    moviePosterFallback.hidden = Boolean(poster);

    if (poster) {
        movieDetailsPoster.src = poster;
    } else {
        movieDetailsPoster.removeAttribute("src");
    }

    movieDetailsDialog.showModal();
}

//API Window 
  let cineSearchApiKey = "";
const genresById = new Map();

// Clean and transform TMDB movie data into CineVerse format.
function cleanMovieData(item) {

    const existingMovie = movies.find(
        movie => Number(movie.tmdbId) === Number(item.id)
    );

    return {
        tmdbId: item.id,

        title: item.title || "Untitled",

        genre: (item.genre_ids ?? [])
            .map(id => genresById.get(id))
            .filter(Boolean)
            .join(" / "),

        year: item.release_date?.slice(0, 4) || "TBA",

        rating: item.vote_count &&
            Number.isFinite(Number(item.vote_average))
            ? Number(item.vote_average).toFixed(1)
            : "",

        plot: item.overview || "",

        backdrop: item.backdrop_path
            ? `https://image.tmdb.org/t/p/w1280${item.backdrop_path}`
            : "",

        picture: item.poster_path
            ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
            : "",

        isWatched: existingMovie?.isWatched ?? false,

        isFavorite: existingMovie?.isFavorite ?? false
    };
}


// Find an existing movie or add a cleaned movie to the main array.
function getOrCreateTmdbMovie(item) {

    const cleanedMovie = cleanMovieData(item);

    const existingMovie = movies.find(
        movie => Number(movie.tmdbId) === Number(item.id)
    );

    if (existingMovie) {
        Object.assign(existingMovie, cleanedMovie);
        return existingMovie;
    }

    movies.push(cleanedMovie);

    return cleanedMovie;
}

async function loadPopularMovies() {
    const container = document.getElementById("popularMovieCards");
    if (!container) return;

    // Reuse the TMDB API key saved in this browser.
const tmdbKeyStorage = "cineverse.tmdbApiKey";
let apiKey = localStorage.getItem(tmdbKeyStorage)?.trim();

     cineSearchApiKey = apiKey || "";
    if (!apiKey) {
        container.textContent = "A TMDB API key is required to load popular movies.";
        return;
    }

    container.textContent = "Loading popular movies…";

    try {
        const url = new URL("https://api.themoviedb.org/3/movie/popular");
        url.searchParams.set("api_key", apiKey);

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`TMDB request failed (${response.status}).`);
        }
        
        localStorage.setItem(tmdbKeyStorage, apiKey);
        const data = await response.json();
        const genreUrl = new URL("https://api.themoviedb.org/3/genre/movie/list");
genreUrl.searchParams.set("api_key", apiKey);

try {
    const genreResponse = await fetch(genreUrl);

    if (genreResponse.ok) {
        const genreData = await genreResponse.json();

        for (const genre of genreData.genres) {
            genresById.set(genre.id, genre.name);
        }
    }
} catch (error) {
    console.warn("Could not load movie genres:", error.message);
}

        const popularMovies = data.results.map(item => {
            const existingMovie = movies.find(movie => movie.tmdbId === item.id);
            if (existingMovie) return existingMovie;

            const movie = {
                tmdbId: item.id,
                title: item.title,
               genre: (item.genre_ids ?? [])
    .map(id => genresById.get(id))
    .filter(Boolean)
    .join(" / "),
                year: item.release_date?.slice(0, 4) || "TBA",
                rating: item.vote_count ? item.vote_average.toFixed(1) : "",
                plot: item.overview || "",
                backdrop: item.backdrop_path
    ? `https://image.tmdb.org/t/p/w1280${item.backdrop_path}`
    : "",
                picture: item.poster_path
                    ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
                    : "",
                isWatched: false,
                isFavorite: false
            };

            // Keep the movie available to the Details and My List buttons.
            movies.push(movie);
            return movie;
        });

        container.innerHTML = popularMovies.length
            ? displayCards(popularMovies)
            : "<p>No popular movies found.</p>";
     // Find featured movies that are absent from the site.
try {
    const discoverUrl = new URL("https://api.themoviedb.org/3/discover/movie");
    discoverUrl.searchParams.set("api_key", apiKey);
    discoverUrl.searchParams.set("sort_by", "vote_average.desc");
    discoverUrl.searchParams.set("vote_count.gte", "500");

    const featuredResponse = await fetch(discoverUrl);
    if (!featuredResponse.ok) {
        throw new Error(`Featured request failed (${featuredResponse.status}).`);
    }

    const { results = [] } = await featuredResponse.json();
    const existingMovies = [...movies, ...popularMovies];
    const existingIds = new Set(
        existingMovies.filter(movie => movie.tmdbId).map(movie => Number(movie.tmdbId))
    );
    const existingTitles = new Set(
        existingMovies.map(movie => movie.title.trim().toLowerCase())
    );

    const newFeaturedMovies = results
        .filter(item =>
            item.title &&
            item.backdrop_path &&
            item.poster_path &&
            !existingIds.has(item.id) &&
            !existingTitles.has(item.title.trim().toLowerCase())
        )
        .slice(0, 5)
        .map(item => {
            const trailerUrl = new URL(
                `https://api.themoviedb.org/3/movie/${item.id}/videos`
            );
            trailerUrl.searchParams.set("api_key", apiKey);

            return {
                tmdbId: item.id,
                title: item.title,
                year: item.release_date?.slice(0, 4) || "TBA",
                genre: (item.genre_ids ?? [])
                    .map(id => genresById.get(id))
                    .filter(Boolean)
                    .join(" / "),
                rating: item.vote_average,
                plot: item.overview || "",
                picture: `https://image.tmdb.org/t/p/w500${item.poster_path}`,
                backdrop: `https://image.tmdb.org/t/p/w1280${item.backdrop_path}`,
                featuredTrailerUrl: trailerUrl.href,
                isWatched: false,
                isFavorite: false
            };
        });

    setFeaturedMovies(newFeaturedMovies);

    if (newFeaturedMovies.length === 0) {
        document.getElementById("featuredMoviePlot").textContent =
            "No new featured movies found.";
    }
} catch (error) {
    console.warn("Could not load featured movies:", error.message);
    document.getElementById("featuredMoviePlot").textContent =
        "Could not load featured movies.";
}

    } catch (error) {
        container.textContent = "Could not load popular movies. Check the Console.";
        console.error(error.message);
    }
}

// Connect the Featured Movie carousel to TMDB, Details, and My List.
const featuredBanner = document.getElementById("featuredMovie");
const featuredPosters = document.getElementById("featuredPosters");
const featuredPause = document.getElementById("featuredPause");
const featuredDetails = document.getElementById("featuredDetails");
const featuredList = document.getElementById("featuredList");
const featuredTrailer = document.getElementById("featuredTrailer");
const featuredTrailerDialog = document.getElementById("featuredTrailerDialog");
const featuredTrailerStatus = document.getElementById("featuredTrailerStatus");
const featuredTrailerFrame = document.getElementById("featuredTrailerFrame");

let featuredMovies = [];
let featuredIndex = 0;
let featuredElapsed = 0;
let featuredTrailerRequest;
let featuredPaused = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const featuredDuration = 10000;

function syncFeaturedListButton() {
    const movie = featuredMovies[featuredIndex];
    featuredList.disabled = !movie;
    if (!movie) return;

    const saved = myListMovieKeys.has(myListMovieKey(movie));
    featuredList.textContent = saved ? "✓ In My List" : "＋ My List";
    featuredList.setAttribute("aria-pressed", String(saved));
}

function renderFeaturedMovie() {
    const movie = featuredMovies[featuredIndex];
    if (!movie) return;

    document.getElementById("featuredMovieTitle").textContent = movie.title;
    document.getElementById("featuredMoviePlot").textContent =
        movie.plot?.trim() ||
        starterMoviePlots.get(movie.title.trim().toLowerCase()) ||
        "No summary available.";

    const rating = Number.parseFloat(movie.rating);
    const tags = [
        movie.genre,
        movie.year,
        Number.isFinite(rating) ? `★ ${rating.toFixed(1)}` : "Not rated"
    ].filter(Boolean);

    const badges = tags.map(text => {
        const badge = document.createElement("span");
        badge.textContent = text;
        return badge;
    });

    document.getElementById("featuredMovieInfo").replaceChildren(...badges);

    const image = movie.backdrop || movie.picture;
const shade = "linear-gradient(to right, rgba(5, 12, 24, 0.72) 0%, rgba(5, 12, 24, 0.32) 30%, transparent 60%)";

    featuredBanner.style.backgroundImage = image
        ? `${shade}, url(${JSON.stringify(image)})`
        : shade;

    featuredDetails.disabled = false;
    featuredTrailer.hidden = !movie.featuredTrailerUrl;
    syncFeaturedListButton();

    featuredPosters.querySelectorAll(".featured-poster").forEach((button, index) => {
        button.setAttribute("aria-current", String(index === featuredIndex));
        button.querySelector("progress").value = 0;
    });
}

function selectFeaturedMovie(index) {
    if (featuredMovies.length === 0) return;

    featuredIndex = (index + featuredMovies.length) % featuredMovies.length;
    featuredElapsed = 0;
    renderFeaturedMovie();
}

function setFeaturedMovies(list) {
    const available = list.filter(movie => movie.picture || movie.backdrop);
    if (available.length === 0) return;

    featuredMovies = [
        ...available.filter(movie => movie.backdrop),
        ...available.filter(movie => !movie.backdrop)
    ].slice(0, 5);

    const posters = featuredMovies.map((movie, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "featured-poster";
        button.setAttribute("aria-label", movie.title);

        const poster = document.createElement("img");
        poster.src = movie.picture || movie.backdrop;
        poster.alt = movie.title;

        const progress = document.createElement("progress");
        progress.max = featuredDuration;
        progress.value = 0;
        progress.setAttribute("aria-label", "Time until next featured movie");

        button.append(poster, progress);
        button.addEventListener("click", () => selectFeaturedMovie(index));
        return button;
    });

    featuredPosters.replaceChildren(...posters);
    document.getElementById("featuredPrev").disabled = posters.length < 2;
    document.getElementById("featuredNext").disabled = posters.length < 2;
    featuredPause.disabled = posters.length < 2;
    selectFeaturedMovie(0);
}

document.getElementById("featuredPrev").addEventListener("click", () => {
    selectFeaturedMovie(featuredIndex - 1);
});

document.getElementById("featuredNext").addEventListener("click", () => {
    selectFeaturedMovie(featuredIndex + 1);
});

featuredPause.textContent = featuredPaused ? "▶ Resume" : "Ⅱ Pause";

featuredPause.addEventListener("click", () => {
    featuredPaused = !featuredPaused;
    featuredPause.textContent = featuredPaused ? "▶ Resume" : "Ⅱ Pause";
});

featuredDetails.addEventListener("click", () => {
    const movie = featuredMovies[featuredIndex];
    if (movie) openMovieDetails(movie);
});

featuredList.addEventListener("click", () => {
    const movie = featuredMovies[featuredIndex];
    if (!movie) return;

    const key = myListMovieKey(movie);

    if (myListMovieKeys.has(key)) {
        myListMovieKeys.delete(key);
    } else {
              // Save the featured movie so My List can restore it after refresh.
        const existingMovie = movies.find(item => myListMovieKey(item) === key);
        const savedMovie = { ...(existingMovie || movie) };
        delete savedMovie.featuredTrailerUrl;

        if (!existingMovie) movies.push(savedMovie);
        searchSavedMovies.set(key, savedMovie);
        myListMovieKeys.add(key);
    }

    try {
        localStorage.setItem(
            searchSavedMoviesKey,
            JSON.stringify([...searchSavedMovies.values()])
        );
        localStorage.setItem(
            myListStorageKey,
            JSON.stringify([...myListMovieKeys])
        );
    } catch (error) {
        console.warn("Could not save My List:", error);
    }

    renderMyList();
         showCvListNotification(movie, myListMovieKeys.has(key));

    document.querySelectorAll(".my-list-toggle").forEach(button => {
        const card = button.closest(".movie-card");
        const cardMovie = card && findMovieForListCard(card);
        if (cardMovie) updateMyListButton(button, cardMovie);
    });

    syncFeaturedListButton();
});

document.addEventListener("click", event => {
    if (event.target.closest(".my-list-toggle")) syncFeaturedListButton();
});

featuredTrailer.addEventListener("click", async () => {
    const movie = featuredMovies[featuredIndex];
    if (!movie?.featuredTrailerUrl || featuredTrailerDialog.open) return;

    const request = new AbortController();
    featuredTrailerRequest = request;
    featuredTrailerStatus.textContent = "Loading trailer…";
    featuredTrailerDialog.showModal();

    try {
        const response = await fetch(movie.featuredTrailerUrl, {
            signal: request.signal
        });

        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        const data = await response.json();
        if (request.signal.aborted) return;

        const trailers = (data.results ?? []).filter(video =>
            video.site === "YouTube" &&
            video.type === "Trailer" &&
            /^[A-Za-z0-9_-]{11}$/.test(video.key)
        );
        const trailer = trailers.find(video => video.official) || trailers[0];

        if (!trailer) {
            featuredTrailerStatus.textContent = "No trailer available.";
            return;
        }

        featuredTrailerFrame.src = `https://www.youtube-nocookie.com/embed/${trailer.key}`;
        featuredTrailerFrame.hidden = false;
        featuredTrailerStatus.textContent = "";
    } catch (error) {
        if (!request.signal.aborted) {
            featuredTrailerStatus.textContent = "Could not load the trailer.";
        }
    }
});

featuredTrailerDialog.addEventListener("close", () => {
    featuredTrailerRequest?.abort();
    featuredTrailerFrame.removeAttribute("src");
    featuredTrailerFrame.hidden = true;
});

setInterval(() => {
    if (
        featuredPaused ||
        featuredMovies.length < 2 ||
        document.hidden ||
        featuredBanner.getClientRects().length === 0 ||
        document.querySelector("dialog[open]")
    ) return;

    featuredElapsed += 100;

    if (featuredElapsed >= featuredDuration) {
        selectFeaturedMovie(featuredIndex + 1);
        return;
    }

    const progress = featuredPosters.querySelector('[aria-current="true"] progress');
    if (progress) progress.value = featuredElapsed;
}, 100);


loadPopularMovies();

//My Movies
const myMovieCards = document.getElementById("myMovieCards");
myMovieCards.innerHTML = displayCards(movies.slice(0, 12));

// Handle Favorite and Watched clicks on Dashboard and My Movies cards.
document.addEventListener("click", function (event) {
    const control = event.target.closest(".heart-icon, .status-btn");
    if (!control || !control.closest("#popularMovieCards, #myMovieCards")) return;

    const card = control.closest(".movie-card");
    if (!card) return;

    if (control.matches(".heart-icon")) {
        card.dataset.favorite = card.dataset.favorite === "yes" ? "no" : "yes";
    } else {
        card.dataset.status = card.dataset.status === "watched" ? "watch-later" : "watched";
    }

    updateMovieData(card);
});
 
// Search TMDB and show the latest results without reloading the page.
const cineSearchForm = document.getElementById("cineSearchForm");
const cineSearchInput = document.getElementById("cineSearchInput");
const cineSearchStatus = document.getElementById("cineSearchStatus");
const cineSearchResults = document.getElementById("cineSearchResults");
let cineSearchRequest;

 // Let users clear the search and cancel any pending request.
const cineSearchClear = document.createElement("button");
cineSearchClear.type = "button";
cineSearchClear.textContent = "×";
cineSearchClear.setAttribute("aria-label", "Close search results");
cineSearchClear.hidden = true;
cineSearchStatus.before(cineSearchClear);

cineSearchClear.addEventListener("click", () => {
    cineSearchRequest?.abort();
    cineSearchResults.replaceChildren();
    cineSearchStatus.textContent = "";
    cineSearchInput.value = "";
    cineSearchClear.hidden = true;
    cineSearchInput.focus();
});

// Clear the results when the search field becomes empty.
cineSearchInput.addEventListener("input", () => {
    if (cineSearchInput.value.trim() === "") {
        cineSearchClear.click();
    }
});

cineSearchForm.addEventListener("submit", async event => {
    event.preventDefault();
    cineSearchClear.hidden = false;
    cineSearchRequest?.abort();
    cineSearchResults.replaceChildren();

    const query = cineSearchInput.value.trim();

    if (!query) {
        cineSearchStatus.textContent = "Enter a movie title.";
        return;
    }

    if (!cineSearchApiKey) {
        cineSearchStatus.textContent = "Reload CineVerse and enter your TMDB API key.";
        return;
    }

    const request = new AbortController();
    cineSearchRequest = request;
    cineSearchStatus.textContent = "Searching…";

    try {
        const url = new URL("https://api.themoviedb.org/3/search/movie");
        url.searchParams.set("api_key", cineSearchApiKey);
        url.searchParams.set("query", query);

        const response = await fetch(url, { signal: request.signal });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        const { results = [] } = await response.json();
        if (request.signal.aborted) return;

       const matches = results;
        cineSearchStatus.textContent = matches.length
            ? `Showing ${matches.length} result(s) for “${query}”.`
            : `No movies found for “${query}”.`;

        for (const movie of matches) {
            const card = document.createElement("article");

            if (movie.poster_path) {
                const poster = document.createElement("img");
                poster.src = `https://image.tmdb.org/t/p/w185${movie.poster_path}`;
                poster.alt = "";
                poster.loading = "lazy";
                card.append(poster);
            }

            const title = document.createElement("h3");
            const year = movie.release_date?.slice(0, 4);
            title.textContent = year ? `${movie.title} (${year})` : movie.title;

            const summary = document.createElement("p");
            summary.textContent = movie.overview || "No summary available.";

            // Open the existing movie details dialog from a search result.
const details = document.createElement("button");
details.type = "button";
details.textContent = "View Details";

details.addEventListener("click", () => {
    openMovieDetails({
        title: movie.title,
        year: year || "TBA",
        rating: movie.vote_count ? movie.vote_average.toFixed(1) : "",
        plot: movie.overview || "",
        picture: movie.poster_path
            ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
            : ""
    });
});

// Add genre, release year, and My List controls to the search card.
const genre = (movie.genre_ids ?? [])
    .map(id => genresById.get(id))
    .filter(Boolean)
    .join(" / ");

const searchMovie = {
    tmdbId: movie.id,
    title: movie.title,
    year: year || "TBA",
    genre,
    rating: movie.vote_count ? movie.vote_average.toFixed(1) : "",
    plot: movie.overview || "",
    picture: movie.poster_path
        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
        : "",
    isWatched: false,
    isFavorite: false
};

title.textContent = searchMovie.title;

const searchMeta = document.createElement("div");
searchMeta.className = "cine-search-meta";

for (const text of [genre || "Genre unavailable", searchMovie.year]) {
    const badge = document.createElement("span");
    badge.textContent = text;
    searchMeta.append(badge);
}

const listButton = document.createElement("button");
listButton.type = "button";
updateMyListButton(listButton, searchMovie);

listButton.addEventListener("click", () => {
    const key = myListMovieKey(searchMovie);

    if (myListMovieKeys.has(key)) {
        myListMovieKeys.delete(key);
    } else {
        const existingMovie = movies.find(item => myListMovieKey(item) === key);
        if (!existingMovie) movies.push(searchMovie);

        searchSavedMovies.set(key, existingMovie || searchMovie);
        myListMovieKeys.add(key);
    }

    try {
        localStorage.setItem(
            searchSavedMoviesKey,
            JSON.stringify([...searchSavedMovies.values()])
        );
        localStorage.setItem(myListStorageKey, JSON.stringify([...myListMovieKeys]));
    } catch (error) {
        console.warn("Could not save My List:", error);
    }

    renderMyList();
    showCvListNotification(searchMovie, myListMovieKeys.has(key));
    updateMyListButton(listButton, searchMovie);
});

card.append(title, summary, searchMeta, details, listButton);

         // Add the rating badge to the search poster card.
const searchRating = document.createElement("span");
searchRating.className = "cine-search-rating";
searchRating.textContent = movie.vote_count && Number.isFinite(movie.vote_average)
    ? `★ ${movie.vote_average.toFixed(1)}`
    : "Unrated";
card.append(searchRating);
            cineSearchResults.append(card);
        }
    } catch (error) {
        if (request.signal.aborted) return;

        cineSearchStatus.textContent = "Search failed. Please try again.";
        console.error("TMDB search:", error.message);
    }
});

// Display, edit, and save the local CineVerse profile.
(() => {
    const byId = id => document.getElementById(id);
    const dialog = byId("cvProfileDialog");
    const form = byId("cvProfileForm");
    const view = byId("cvProfileView");
    const nameInput = byId("cvProfileNameInput");
    const handleInput = byId("cvProfileHandleInput");
    const genresInput = byId("cvProfileGenresInput");
    const photoInput = byId("cvProfilePhotoInput");
    const message = byId("cvProfileMessage");
    const saveButton = form.querySelector('button[type="submit"]');
    const storageKey = "cineverse.profile";

    const defaults = {
        name: "Sanga Barrai",
        handle: "SangaNoir",
        genres: "Adventure and Sci-Fi",
        photo: "assets/sanga-profile.jpeg"
    };

    let profile = { ...defaults };

    try {
        const saved = JSON.parse(localStorage.getItem(storageKey) || "null");
        if (saved) profile = { ...defaults, ...saved };
    } catch (error) {
        console.warn("Could not read the profile:", error);
    }

    function renderProfile() {
        byId("cvProfileName").textContent = profile.name;
        byId("cvProfileHandle").textContent = `@${profile.handle}`;
        byId("cvProfileGenres").textContent = profile.genres
            ? `Favorite genres: ${profile.genres}`
            : "";

        byId("cvProfilePhoto").src = profile.photo;
        byId("cvProfileThumb").src = profile.photo;
        byId("cvProfileWatched").textContent =
            movies.filter(movie => movie.isWatched).length;
        byId("cvProfileSaved").textContent = myListMovieKeys.size;
    }

    function showProfile() {
        form.hidden = true;
        view.hidden = false;
    }

    byId("cvProfileOpen").addEventListener("click", () => {
        renderProfile();
        showProfile();
        dialog.showModal();
    });

    byId("cvProfileClose").addEventListener("click", () => dialog.close());
    
    // Close the profile when the user clicks outside the box.
dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;

    const box = dialog.getBoundingClientRect();
    const outside = event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom;

    if (outside) dialog.close();
});

    byId("cvProfileEdit").addEventListener("click", () => {
        form.reset();
        nameInput.value = profile.name;
        handleInput.value = profile.handle;
        genresInput.value = profile.genres;
        message.textContent = "";
        view.hidden = true;
        form.hidden = false;
        nameInput.focus();
    });

    byId("cvProfileCancel").addEventListener("click", () => {
        showProfile();
        byId("cvProfileEdit").focus();
    });

    form.addEventListener("submit", async event => {
        event.preventDefault();

        const name = nameInput.value.trim();
        const handle = handleInput.value.trim().replace(/^@/, "");
        const genres = genresInput.value.trim();
        const file = photoInput.files[0];

        if (!name || !/^[a-zA-Z0-9_.-]{1,24}$/.test(handle)) {
            message.textContent =
                "Enter a name and a username using letters, numbers, dots, underscores, or hyphens.";
            return;
        }

        if (file && (
            !["image/jpeg", "image/png", "image/webp"].includes(file.type) ||
            file.size > 1024 * 1024
        )) {
            message.textContent = "Choose a JPG, PNG, or WebP photo up to 1 MB.";
            return;
        }

        saveButton.disabled = true;
        message.textContent = "";

        try {
            let photo = profile.photo;

            if (file) {
                photo = await new Promise((resolve, reject) => {
                    const reader = new FileReader();
                    reader.onload = () => resolve(reader.result);
                    reader.onerror = () => reject(reader.error);
                    reader.readAsDataURL(file);
                });
            }

            if (!dialog.open || form.hidden) return;

            const updated = { name, handle, genres, photo };
            localStorage.setItem(storageKey, JSON.stringify(updated));
            profile = updated;
            renderProfile();
            showProfile();
            byId("cvProfileEdit").focus();
        } catch (error) {
            message.textContent = "Could not save your profile. Try a smaller photo.";
            console.warn("Could not save the profile:", error);
        } finally {
            saveButton.disabled = false;
        }
    });

    renderProfile();
})();

// Connect the Settings cards to CineVerse theme, profile, and TMDB.
(() => {
    const settings = document.getElementById("settings");
    const themeButtons = settings.querySelectorAll("[data-cv-theme]");
    const themeToggle = document.getElementById("themeToggle");
    const themeKey = "cineverse.theme";
    const apiStorageKey = "cineverse.tmdbApiKey";

    function syncThemeButtons() {
        const theme = document.body.classList.contains("dark") ? "dark" : "light";

        for (const button of themeButtons) {
            button.setAttribute("aria-pressed", String(button.dataset.cvTheme === theme));
        }
    }

    const savedTheme = localStorage.getItem(themeKey);
    if (
        (savedTheme === "light" || savedTheme === "dark") &&
        document.body.classList.contains("dark") !== (savedTheme === "dark")
    ) {
        themeToggle.click();
    }

    syncThemeButtons();

    themeToggle.addEventListener("click", () => {
        const theme = document.body.classList.contains("dark") ? "dark" : "light";
        localStorage.setItem(themeKey, theme);
        syncThemeButtons();
    });

    for (const button of themeButtons) {
        button.addEventListener("click", () => {
            const wantsDark = button.dataset.cvTheme === "dark";

            if (document.body.classList.contains("dark") !== wantsDark) {
                themeToggle.click();
            }
        });
    }

    function syncSettingsProfile() {
        document.getElementById("cvSettingsName").textContent =
            document.getElementById("cvProfileName").textContent;
        document.getElementById("cvSettingsHandle").textContent =
            document.getElementById("cvProfileHandle").textContent;
        document.getElementById("cvSettingsPhoto").src =
            document.getElementById("cvProfileThumb").src;
    }

    syncSettingsProfile();

    document.getElementById("cvProfileDialog")
        .addEventListener("close", syncSettingsProfile);

    document.getElementById("cvSettingsEdit").addEventListener("click", () => {
        document.getElementById("cvProfileOpen").click();
        document.getElementById("cvProfileEdit").click();
    });

    const form = document.getElementById("cvTmdbForm");
    const input = document.getElementById("apikey");
    const showButton = document.getElementById("cvTmdbShow");
    const saveButton = document.getElementById("saveapikey");
    const status = document.getElementById("cvTmdbStatus");
    const message = document.getElementById("settingsmessage");

    if (localStorage.getItem(apiStorageKey)) {
        status.textContent = "Key saved";
        input.placeholder = "Enter a new key to replace it";
    }

    showButton.addEventListener("click", () => {
        const show = input.type === "password";
        input.type = show ? "text" : "password";
        showButton.textContent = show ? "Hide" : "Show";
    });

    form.addEventListener("submit", async event => {
        event.preventDefault();

        const key = input.value.trim();
        if (!key) {
            message.textContent = "Enter your TMDB API key.";
            return;
        }

        saveButton.disabled = true;
        message.textContent = "Checking your key…";

        try {
            const url = new URL("https://api.themoviedb.org/3/movie/popular");
            url.searchParams.set("api_key", key);
            const response = await fetch(url);

            if (!response.ok) {
                message.textContent = response.status === 401
                    ? "TMDB rejected this key. Check it and try again."
                    : "Could not verify the key. Try again.";
                return;
            }

            localStorage.setItem(apiStorageKey, key);
            cineSearchApiKey = key;
            input.value = "";
            input.type = "password";
            input.placeholder = "Enter a new key to replace it";
            showButton.textContent = "Show";
            status.textContent = "Connected";
            status.dataset.connected = "true";
            message.textContent = "Saved on this browser.";

            await loadPopularMovies();
        } catch {
            message.textContent = "Could not verify or save the key. Try again.";
        } finally {
            saveButton.disabled = false;
        }
    });
})();