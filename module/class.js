
export class Book {
  #id;
  #title;
  #author;
  #favorite;

  constructor(id, title, author, favorite) {
    this.#id = id;
    this.#title = title;
    this.#author = author;
    this.#favorite = favorite;
  }

  // Getters
  get id() {
    return this.#id;
  }
  get title() {
    return this.#title;
  }
  get author() {
    return this.#author;
  }
  get favorite() {
    return this.#favorite;
  }

 toggleFavorite() {
    this.#favorite = !this.#favorite;
    return this.#favorite;
  }
}
