import { useForm } from "react-hook-form";
import { useContext } from "react";
import { BooksContext } from "../contexts/BooksContext";

function SearchForm() {
  const { fetchBooks, state } = useContext(BooksContext);
  const { loading } = state;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  function onSubmit(data) {
    fetchBooks(data.search);
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="input-wrapper"
      autoComplete="off"
    >
      <input
        type="search"
        placeholder={
          errors.search
            ? errors.search.message
            : "Procurar no acervo..."
        }
        className={`input-field ${errors.search ? "error" : ""}`}
        autoComplete="off"
        {...register("search", {
          required: "Digite algo para buscar",
        })}
      />

      <button
        type="submit"
        className="btn"
        disabled={loading}
      >
        {loading ? "Buscando..." : "Pesquisar"}
      </button>
    </form>
  );
}

export default SearchForm;