const API_KEY = "AIzaSyDjKU0jx8iKo-tF11zFBM8ltUgHiogb8W4";

export async function searchBooks(query) {
  try {
    const response = await fetch(
      `https://www.googleapis.com/books/v1/volumes?q=intitle:${query}&printType=books&maxResults=20&orderBy=relevance&key=${API_KEY}`
    );

    const data = await response.json();

    if (!data.items) return [];

    const filteredBooks = data.items.filter((book) => {
      const info = book.volumeInfo;

      return (
        info.title &&
        info.authors &&
        info.imageLinks?.thumbnail &&
        info.printType === "BOOK"
      );
    });

    return filteredBooks;

  } catch (error) {
    console.error("Erro ao buscar livros:", error);
    return [];
  }
}