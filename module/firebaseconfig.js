export const baseUrl = "https://readinglist-8b007-default-rtdb.europe-west1.firebasedatabase.app/books"


export const getBooks = async () =>{
    const url = baseUrl + '.json'

    const response = await fetch(url)
    const data = await response.json()

    return data
}

export const postBook = async (book) => {
  const newBook = {
    title: book.title,
    author: book.author,
    favorite: book.favorite ?? false,
  };

  const options = {
    method: "POST",
    body: JSON.stringify(newBook),
    headers: {
      "Content-type": "application/json; charset=UTF-8",
    },
  };
  const response = await fetch(baseUrl + ".json", options);
  return response.json();
};

export const deleteBook = async (bookId) => {
  const response = await fetch(`${baseUrl}/${bookId}.json`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Kunde inte ta bort boken");
  }

  return true;
};


  
export const updateBook = async (id, data) => {
  const res = await fetch(`${baseUrl}/${id}.json`, {
    method: "PATCH",          
    body: JSON.stringify(data),
    headers: { "Content-Type": "application/json" },
  });
  return res.json();
};