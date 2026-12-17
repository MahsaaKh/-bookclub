
const bookLibrary = {
    "Fantasy": [
        {
            title: "The Song of Achilles",
            author: "Madeline Miller"
        },
        {
            title: "The Night Circus",
            author: "Erin Morgenstern"
        },
        {
            title: "A Court of Thorns and Roses",
            author: "Sarah J. Maas"
        }
    ],

    "Romance": [
        {
            title: "Pride and Prejudice",
            author: "Jane Austen"
        },
        {
            title: "Book Lovers",
            author: "Emily Henry"
        }
    ],

    "Mystery": [
        {
            title: "The Thursday Murder Club",
            author: "Richard Osman"
        },
        {
            title: "Gone Girl",
            author: "Gillian Flynn"
        }
    ],

    "Thriller": [
        {
            title: "The Silent Patient",
            author: "Alex Michaelides"
        },
        {
            title: "The Housemaid",
            author: "Freida McFadden"
        }
    ],

    "Dark Academia": [
        {
            title: "The Secret History",
            author: "Donna Tartt"
        },
        {
            title: "Babel",
            author: "R.F. Kuang"
        },
        {
            title: "If We Were Villains",
            author: "M.L. Rio"
        }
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

    "Classics": [
        {
            title: "Jane Eyre",
            author: "Charlotte Brontë"
        },
        {
            title: "Wuthering Heights",
            author: "Emily Brontë"
        }
    ],

    "Science Fiction": [
        {
            title: "Project Hail Mary",
            author: "Andy Weir"
        },
        {
            title: "Dune",
            author: "Frank Herbert"
        }
    ],

    "Historical Fiction": [
        {
            title: "The Book Thief",
            author: "Markus Zusak"
        },
        {
            title: "The Nightingale",
            author: "Kristin Hannah"
        }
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
