import {postBook, getBooks, baseUrl, deleteBook, updateBook,} from "./module/firebaseconfig.js";

import { Book } from "./module/class.js";

let bookArr = [];

// Filtrering

// Tar in böcker och filtervärde
// Return en ny array med filtrerade böcker
const filterBooks = (books, filterValue) =>
  filterValue === "favorites"
    ? books.filter((book) => book.favorite)
    : [...books]; // Alla böcker om inget filter

//  Sortering

// Returnerar en ny sorterad array
const sortBooks = (books, sortValue) =>
  [...books].sort((a, b) => {
    switch (sortValue) {
      case "title-asc":
        return a.title.localeCompare(b.title, "sv");
      case "title-desc":
        return b.title.localeCompare(a.title, "sv");
      case "author-asc":
        return a.author.localeCompare(b.author, "sv");
      case "author-desc":
        return b.author.localeCompare(a.author, "sv");
      case "order-desc":
        return b.id.localeCompare(a.id);
      default:
        return a.id.localeCompare(b.id); // order-asc
    }
  });

//  Kombinerad funktion

// Returnerar en ny array med filtrerade och sorterade böcker
const applyFilterAndSort = (books, filterValue, sortValue) =>
  sortBooks(filterBooks(books, filterValue), sortValue);

const filterSelect = document.getElementById("filterSelect");
const sortSelect = document.getElementById("sortSelect");

function updateBooksView() {
  // Kör funktionell logik på state och UI-val
  const result = applyFilterAndSort(
    bookArr,
    filterSelect.value,
    sortSelect.value,
  );

  renderBooks(result); // Uppdatera sidan med resultatet
}

filterSelect.addEventListener("change", updateBooksView);
sortSelect.addEventListener("change", updateBooksView);

// Funktion för att lägga till <li> med radera-knapp
const addBookToList = (book) => {
  const list = document.getElementById("bookList");
  const li = document.createElement("li");
  li.textContent = `Title: ${book.title} -  Author: ${book.author}`;

  li.style.fontWeight = book.favorite ? "bold" : "normal";

  // Favorit knapp
  const makeFav = document.createElement("button");
  makeFav.textContent = "toggle favorit ";
  makeFav.style.marginLeft = "5px";

  makeFav.addEventListener("click", async () => {
    try {
      // Räkna om nytt favoritvärde
      const newFavorite = !book.favorite;

      // Skicka update till Firebase
      await updateBook(book.id, { favorite: newFavorite });

      book.toggleFavorite();

      // Rendera om listan med nya värden
      updateBooksView();
    } catch (err) {
      alert("Could not update favorite");
    }
  });

  // Radera knapp
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Radera";
  deleteBtn.style.marginLeft = "1px";
  deleteBtn.addEventListener("click", async () => {
    try {
      await deleteBook(book.id);
      li.remove();
    } catch (err) {
      alert("Kunde inte radera boken");
    }
  });

  li.appendChild(makeFav);
  li.appendChild(deleteBtn);
  list.appendChild(li);
};
function renderBooks(books) {
  const list = document.getElementById("bookList");
  list.innerHTML = ""; // töm listan

  books.forEach((book) => addBookToList(book)); // lägg till varje bok
}

// Hämta alla böcker vid start
getBooks().then((data) => {
  for (const [id, bookData] of Object.entries(data)) {
    const book = new Book(
      id,
      bookData.title,
      bookData.author,
      bookData.favorite ?? false,
    );
    bookArr.push(book);
    addBookToList(book);
  }

  // Apply filter/sort on initial load
  updateBooksView();
});

// Koppla formuläret
const bookForm = document.getElementById("bookForm");
bookForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const title = document.getElementById("titleInput").value;
  const author = document.getElementById("authorInput").value;

  try {
    const result = await postBook({ title, author });
    const newBookInstance = new Book(result.name, title, author);

    bookArr.push(newBookInstance); // Lägg till i arrayen
    updateBooksView(); // Rendera nya listan

    bookForm.reset();
  } catch (err) {
    alert(err);
  }
});
