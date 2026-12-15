
const genres = [
    "Fantasy",
    "Romance",
    "Mystery",
    "Thriller",
    "Dark Academia",
    "Contemporary",
    "Classics",
    "Science Fiction",
    "Historical Fiction"
];

const rollButton = document.getElementById("roll-genre");
const genreResult = document.getElementById("genre-result");

rollButton.addEventListener("click", function() {

    const randomIndex = Math.floor(
        Math.random() * genres.length
    );

    const selectedGenre = genres[randomIndex];

    genreResult.textContent = selectedGenre;

});
