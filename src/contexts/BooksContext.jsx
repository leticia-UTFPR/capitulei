import { createContext, useReducer } from "react";
import { booksReducer, initialState } from "../components/reducers/booksReducer";
import { searchBooks } from "../components/services/googleBooks";

// eslint-disable-next-line react-refresh/only-export-components
export const BooksContext = createContext();

export function BooksProvider({ children }) {
  const [state, dispatch] = useReducer(booksReducer, initialState);

  async function fetchBooks(query) {
    try {
      dispatch({ type: "FETCH_START" });

      const books = await searchBooks(query);

      dispatch({ type: "FETCH_SUCCESS", payload: books });

    } catch (error) {
      dispatch({
        type: "FETCH_ERROR",
        payload: error.message,
      });
    }
  }

  function addFavorite(book) {
    dispatch({
      type: "ADD_FAVORITE",
      payload: book,
    });
  }

  return (
    <BooksContext.Provider value={{ 
      state, 
      dispatch, 
      fetchBooks, 
      addFavorite
    }}>
      {children}
    </BooksContext.Provider>
  );
}