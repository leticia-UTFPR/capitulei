const API_KEY = import.meta.env.VITE_API_KEY;

export async function searchBooks(query) {
  try {
    if (!query) return [];

    let url = `https://www.googleapis.com/books/v1/volumes?q=intitle:${query}&printType=books&maxResults=20&orderBy=relevance`;

    if (API_KEY) {
      url += `&key=${API_KEY}`;
    }

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Erro na requisição da API");
    }

    const data = await response.json();

    if (!data.items) return [];

    const filteredBooks = data.items.filter((book) => {
      const info = book.volumeInfo;

      return (
        info?.title &&
        info?.authors &&
        info?.imageLinks?.thumbnail &&
        info?.printType === "BOOK"
      );
    });

    return filteredBooks;

  } catch (error) {
    console.error("Erro ao buscar livros:", error);
    return [];
  }
}