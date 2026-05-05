export const initialState = {
  books: [],
  favorites: [],
  loading: false,
  error: null,
};

export function booksReducer(state, action) {
  switch (action.type) {

    case "FETCH_START":
      return {
        ...state,
        loading: true,
        error: null,
      };

    case "FETCH_SUCCESS":
      return {
        ...state,
        loading: false,
        books: action.payload,
      };

    case "FETCH_ERROR":
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    case "ADD_FAVORITE": {
      const alreadyExists = state.favorites.some(
        (fav) => fav.id === action.payload.id
      );

      if (alreadyExists) {
        return state;
      }

      return {
        ...state,
        favorites: [...state.favorites, action.payload],
      };
    }

    default:
      return state;
  }
}