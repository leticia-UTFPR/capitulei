import { useContext } from "react";

import logo from "../assets/images/logo.svg";
import heroBanner from "../assets/images/hero-banner.png";
import heroBg from "../assets/images/hero-bg.jpg";
import sectionBg from "../assets/images/section-bg.jpg";

import BookCard from "../components/BookCard";
import SearchForm from "../components/SearchForm";
import { BooksContext } from "../contexts/BooksContext";

function Home() {

  const { state } = useContext(BooksContext);
  const { books, favorites, loading, error } = state;

  return (
    <>
      {/* HEADER */}
      <header className="header">
        <div className="header-top">
          <div className="container">

            <a href="#" className="logo">
              <img src={logo} alt="capitulei home" width="138" height="28" />
            </a>

            <SearchForm />

            <div className="header-action">
              <button className="nav-open-btn">
                ☰
              </button>
            </div>

          </div>
        </div>

        <div className="overlay"></div>
      </header>

      <main>
        <article>

          {/* HERO */}
          <section
            className="section hero has-bg-image"
            style={{ backgroundImage: `url(${heroBg})` }}
          >
            <div className="container">

              <div className="hero-content">

                <h1 className="h1 hero-title has-after">
                  Encontre novas <br />
                  coleções de livros
                </h1>

                <p className="hero-text">
                  Explore diferentes títulos, descubra novas histórias e encontre leituras que combinam com você de forma simples e rápida.
                </p>

                <div className="btn-wrapper">

                  <a href="#" className="btn">
                    <span className="span">Explorar</span>
                    <ion-icon name="arrow-forward"></ion-icon>
                  </a>

                  <button className="play-btn" aria-label="play video">
                    <ion-icon name="play-outline"></ion-icon>
                  </button>

                </div>

              </div>

              <figure className="hero-banner">
                <img src={heroBanner} alt="hero banner" className="w-100" />
              </figure>

            </div>
          </section>

          {/* FEATURED */}
          <section className="section featured">
            <div className="container">

              <h2 className="h2 section-title">Resultados encontrados</h2>

              <p className="section-text">
                Veja os livros disponíveis de acordo com sua busca e explore diferentes opções para sua próxima leitura.
              </p>

              {loading && <p>Carregando...</p>}
              {error && <p>{error}</p>}

              <ul className="grid-list">
                {!loading && books.map((book) => {
                  const info = book.volumeInfo;

                  return (
                    <BookCard
                      key={book.id}
                      book={{
                        id: book.id,
                        title: info.title,
                        author: info.authors?.join(", ") || "Autor desconhecido",
                        image: info.imageLinks?.thumbnail || "/assets/images/book-1.png",
                      }}
                    />
                  );
                })}
              </ul>

            </div>
          </section>

          {/* OFFER */}
          <section
            className="section offer has-bg-image"
            style={{ backgroundImage: `url(${sectionBg})` }}
          >
            <div className="container">

              <p className="section-subtitle">Sobre o Capitulei</p>

              <h2 className="h2 section-title">
                Descubra histórias e mergulhe no universo da leitura
              </h2>

              <p className="section-text">
                O Capitulei é uma aplicação que facilita a busca por livros, reunindo diferentes obras em um só lugar. Inspirado na personagem Capitu, do livro "Dom Casmurro" de Machado de Assis, simbolizando a imersão e o envolvimento com histórias marcantes.
              </p>

              <a href="#" className="btn">Saber mais</a>

            </div>
          </section>

          {/* POPULAR */}
          <section className="section popular">
            <div className="container">

              <h2 className="h2 section-title">Seus favoritos</h2>

              <p className="section-text">
                Os livros que você salvou para acessar depois e continuar explorando suas próximas leituras.
              </p>

              <ul className="product-list has-scrollbar">
                {favorites.map((book, index) => (
                  <BookCard key={index} book={book} />
                ))}
              </ul>

            </div>
          </section>

        </article>
      </main>

      {/* FOOTER */}
      <footer
        className="footer has-bg-image"
        style={{ backgroundImage: `url(${sectionBg})` }}
      >
        <div className="footer-top section">
          <div className="container grid-list">

            <div className="footer-brand">

              <a href="#" className="logo">
                <img src={logo} alt="capitulei home" width="138" height="28" />
              </a>

              <p className="footer-text">
                Capitulei é um projeto desenvolvido para a disciplina de Programação Fullstack, com foco na integração de APIs e construção de interfaces modernas utilizando React.
                Desenvolvido por: Letícia Marchioni dos Santos
              </p>

            </div>

          </div>
        </div>
      </footer>

      <a href="#top" className="back-top-btn">
        ↑
      </a>
    </>
  );
}

export default Home;