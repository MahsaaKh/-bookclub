
const bookLibrary = {
    "Fantasy": [
        { title: "The Song of Achilles", author: "Madeline Miller"},
        { title: "Circe", author: "Madeline Miller" },
        { title: "The Night Circus", author: "Erin Morgenstern" },
        { title: "A Court of Thorns and Roses", author: "Sarah J. Maas" },
        { title: "Six of Crows", author: "Leigh Bardugo" },
        { title: "Babel", author: "R.F. Kuang" },
        { title: "Piranesi", author: "Susanna Clarke" },
        { title: "The Will of the Many", author: "James Islington" },
        { title: "The Sword of Kaigen", author: "M.L. Wang" },
        { title: "The Priory of the Orange Tree", author: "Samantha Shannon" }
    ],

    "Romance": [
        { title: "Pride and Prejudice", author: "Jane Austen" },
        { title: "Book Lovers", author: "Emily Henry" },
        { title: "The Wedding People", author: "Alison Espach" }
    ],

    "Mystery & Thriller": [
        { title: "The Thursday Murder Club", author: "Richard Osman" },
        { title: "Gone Girl", author: "Gillian Flynn" },
        { title: "The Silent Patient", author: "Alex Michaelides" },
        { title: "The Housemaid", author: "Freida McFadden" }
    ],

    "Dark Academia": [

        { title: "Babel", author: "R.F. Kuang" },
        { title: "The Secret History", author: "Donna Tartt" },
        { title: "If We Were Villains", author: "M.L. Rio" },
        { title: "The Goldfinch", author: "Donna Tartt" }
    ],

    "Contemporary": [
        {
            title: "Tomorrow, and Tomorrow, and Tomorrow",
            author: "Gabrielle Zevin"
        },
        {
            title: "Normal People",
            author: "Sally Rooney"
        }
    ],

      "Literary Fiction": [
        { title: "Pachinko", author: "Min Jin Lee" },
        { title: "My Year of Rest and Relaxation", author: "Ottessa Moshfegh" },
        { title: "Remarkably Bright Creatures", author: "Shelby Van Pelt" },
        { title: "Tomorrow, and Tomorrow, and Tomorrow", author: "Gabrielle Zevin" },
        { title: "Normal People", author: "Sally Rooney" },
        { title: "Yesteryear", author: "Caro Claire Burke" },
        { title: "The Wedding People", author: "Alison Espach" },
        { title: "The Vanishing Half", author: "Brit Bennett" },
        { title: "The God of Small Things", author: "Arundhati Roy" },
        { title: "A Little Life", author: "Hanya Yanagihara" }
    ],

    "Classics": [
        { title: "Jane Eyre", author: "Charlotte Brontë" },
        { title: "Wuthering Heights", author: "Emily Brontë" },
        { title: "The Bell Jar", author: "Sylvia Plath" },
        { title: "I Who Have Never Known Men", author: "Jacqueline Harpman" },
        { title: "The Odyssey", author: "Homer" }
    ],

    "Science Fiction": [
        { title: "Project Hail Mary", author: "Andy Weir" },
        { title: "Dune", author: "Frank Herbert" },
        { title: "The Seven Husbands of Evelyn Hugo", author: "Taylor Jenkins Reid" }
    ],

    "Historical Fiction": [
        { title: "Hamnet", author: "Maggie O'Farrell" },
        { title: "The Book Thief", author: "Markus Zusak" },
        { title: "The Nightingale", author: "Kristin Hannah" }
    ]
};


// GET HTML ELEMENTS

const rollGenreButton = document.getElementById("roll-genre");
const genreResult = document.getElementById("genre-result");

const rollBookButton = document.getElementById("roll-book");
const bookResult = document.getElementById("book-result");


// CURRENTLY SELECTED GENRE

let selectedGenre = null;


// ROLL FOR A GENRE

rollGenreButton.addEventListener("click", function() {

    const genres = Object.keys(bookLibrary);

    const randomIndex = Math.floor(
        Math.random() * genres.length
    );

    selectedGenre = genres[randomIndex];

    genreResult.textContent = selectedGenre;

    // Reset previous book selection
    bookResult.textContent = "Roll to discover your book!";

    // Unlock the book dice
    rollBookButton.disabled = false;

});


// ROLL FOR A BOOK WITHIN THE SELECTED GENRE

rollBookButton.addEventListener("click", function() {

    if (!selectedGenre) {
        return;
    }

    const availableBooks = bookLibrary[selectedGenre];

    const randomIndex = Math.floor(
        Math.random() * availableBooks.length
    );

    const selectedBook = availableBooks[randomIndex];

    bookResult.textContent =
        selectedBook.title + " by " + selectedBook.author;

});
