import { useContext } from "react";
import { BooksContext } from "../contexts/BooksContext";

function BookCard({ book }) {
  const { addFavorite } = useContext(BooksContext);

  return (
    <li>
      <div className="product-card">

        <div className="card-banner img-holder">

          <div className="img-inner">
            <img
              src={book.image}
              loading="lazy"
              alt={book.title}
              className="img-cover"
            />
          </div>

          <div className="card-action">

            <button
              className="action-btn"
              aria-label="quick view"
              title="Quick View"
            >
              <ion-icon name="eye-outline"></ion-icon>
            </button>

            <button
              className="action-btn"
              aria-label="add to wishlist"
              title="Add to Wishlist"
              onClick={() => addFavorite(book)}
            >
              <ion-icon name="heart-outline"></ion-icon>
            </button>

          </div>
        </div>

        <div className="card-content">

          <h3 className="h3">
            <a href="#" className="card-title">
              {book.title}
            </a>
          </h3>

          <data className="card-writer" value={book.author}>
            {book.author}
          </data>

        </div>

      </div>
    </li>
  );
}

export default BookCard;