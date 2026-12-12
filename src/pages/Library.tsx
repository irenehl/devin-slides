import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  ArrowRight,
  MagnifyingGlass,
  Stack,
  Clock,
  Broadcast,
  Plus,
} from "@phosphor-icons/react";
import { decks, type Deck } from "../decks";
import { talkDecks as talks } from "../decks/talks";
import { ShellHeader, ConnectionNotice, UploadContent } from "../components/Shell";
import { Modal } from "../components/Modal";
import { DevinSymbol } from "../brand/Hex";
import { DevinBot } from "../brand/DevinBot";
import { Otter } from "../brand/Otter";
import { DevinLogo } from "../brand/Brand";
import { EVENT, eventPlace } from "../brand/event";

const [eventDeck] = decks;

/** The talk's own cover (slide 01): slide 00 is the same holding screen for every deck. */
function talkCover(deck: Deck) {
  return (deck.slides[1] ?? deck.slides[0]).component;
}

function draftCount(deck: Deck) {
  return deck.slides.filter((slide) => slide.draft).length;
}

export function Library() {
  const [search, setSearch] = useState("");
  const [uploadOpen, setUploadOpen] = useState(false);
  const query = search.trim().toLowerCase();
  const filtered = talks.filter((deck) =>
    `${deck.title} ${deck.category} ${deck.speaker?.name ?? ""}`
      .toLowerCase()
      .includes(query),
  );
  const EventCover = eventDeck.slides[0].component;
  return (
    <div className="app-shell">
      <ShellHeader />
      <main className="library-main">
        <section className="library-hero" aria-labelledby="library-title">
          <div className="library-hero-text">
            <ul className="library-facts">
              {[EVENT.date, EVENT.venue, EVENT.city].filter(Boolean).map((fact) => (
                <li key={fact}>{fact}</li>
              ))}
              <li>{EVENT.hashtag}</li>
            </ul>
            <h1 id="library-title">
              Las slides de la
              <br />
              comunidad <span className="library-accent">Devin.</span>
            </h1>
            <p className="library-lead">
              Cada speaker sube su charla al mismo repositorio, con la línea
              gráfica de Devin: portada, guía en el teléfono del público y
              encuestas en vivo.
            </p>
            <div className="library-actions">
              <Link
                className="button primary large"
                to="/deck/$deckSlug"
                params={{ deckSlug: eventDeck.slug }}
                search={{ slide: undefined }}
              >
                Abrir la apertura <ArrowUpRight size={18} />
              </Link>
              <button className="button secondary large" onClick={() => setUploadOpen(true)}>
                Subí tu charla <Plus size={18} />
              </button>
            </div>
          </div>
          <div className="library-hero-visual">
            <Link
              to="/deck/$deckSlug"
              params={{ deckSlug: eventDeck.slug }}
              search={{ slide: undefined }}
              className="library-hero-cover"
              aria-label={`Abrir ${eventDeck.title}`}
            >
              <div className="slide-stage">
                <EventCover />
              </div>
            </Link>
            <span className="library-hero-note">
              <Broadcast size={16} /> Apertura · {eventDeck.slides.length - 1}{" "}
              slides · {eventDeck.duration}
            </span>
          </div>
        </section>

        <section id="agenda" className="library-agenda" aria-labelledby="agenda-title">
          <div className="library-heading">
            <div>
              <h2 id="agenda-title">La agenda</h2>
              <p>
                Charlas de la comunidad sobre cómo trabajamos con Devin. Cada
                speaker arma su contenido y lo sube con un pull request.
              </p>
            </div>
            <label className="search-field">
              <MagnifyingGlass size={18} />
              <input
                aria-label="Buscar charlas"
                placeholder="Buscar por tema o speaker…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              {search && (
                <button aria-label="Limpiar búsqueda" onClick={() => setSearch("")}>
                  ×
                </button>
              )}
            </label>
          </div>

          {filtered.length > 0 ? (
            <ol className="talk-grid">
              {filtered.map((deck) => {
                const Cover = talkCover(deck);
                const drafts = draftCount(deck);
                const total = deck.slides.length - 1;
                const order = talks.indexOf(deck) + 1;
                return (
                  <li className="talk-card" key={deck.slug}>
                    <Link
                      to="/deck/$deckSlug"
                      params={{ deckSlug: deck.slug }}
                      search={{ slide: undefined }}
                      className="talk-cover"
                      aria-label={`Abrir ${deck.title}`}
                    >
                      <div className="slide-stage">
                        <Cover />
                      </div>
                      <span className="talk-order">{String(order).padStart(2, "0")}</span>
                    </Link>
                    <div className="talk-meta">
                      <div className="talk-speaker">
                        {deck.speaker && (
                          <span className="talk-face" aria-hidden="true">
                            <DevinBot bot={deck.speaker.bot} />
                          </span>
                        )}
                        <span>
                          <strong>{deck.speaker?.name}</strong>
                          <span>{deck.category}</span>
                        </span>
                      </div>
                      <h3>{deck.title}</h3>
                      <div className="talk-progress" aria-label={`${total - drafts} de ${total} slides con contenido`}>
                        <span className="talk-progress-bar">
                          <span style={{ width: `${((total - drafts) / total) * 100}%` }} />
                        </span>
                        <span>
                          {drafts > 0 ? `${drafts} de ${total} slides por armar` : "Contenido completo"}
                        </span>
                      </div>
                      <div className="talk-footer">
                        <span className="deck-facts">
                          <span><Stack size={15} />{total} slides</span>
                          <span><Clock size={15} />{deck.duration}</span>
                        </span>
                        <Link
                          className="button subtle"
                          to="/slides/$deckSlug"
                          params={{ deckSlug: deck.slug }}
                          search={{ slide: undefined }}
                          aria-label={`Ver slides de ${deck.title}`}
                        >
                          Ver slides <ArrowRight size={16} />
                        </Link>
                      </div>
                    </div>
                  </li>
                );
              })}
              {!query && (
                <li className="talk-card talk-card--new">
                  <button className="talk-new" onClick={() => setUploadOpen(true)}>
                    <span className="talk-new-hex" aria-hidden="true">
                      <DevinBot bot="blossom" />
                    </span>
                    <strong>Tu charla va acá</strong>
                    <span>Copiá la charla de ejemplo, armá tus slides y abrí un pull request.</span>
                    <span className="talk-new-cta">
                      Cómo subirla <ArrowRight size={16} />
                    </span>
                  </button>
                </li>
              )}
            </ol>
          ) : (
            <div className="search-empty">
              <DevinBot bot="cloud" mood="asleep" className="search-empty-face" />
              <h3>No encontramos esa charla.</h3>
              <p>Probá con otro tema o con el nombre de un speaker.</p>
              <button className="button secondary" onClick={() => setSearch("")}>
                Ver toda la agenda
              </button>
            </div>
          )}
        </section>
        <ConnectionNotice />
      </main>
      <footer className="library-footer dv-on-dark">
        <Otter className="library-footer-otter" />
        <div>
          <span className="library-footer-brands">
            <DevinLogo className="library-footer-logo" />
          </span>
          <span className="library-footer-tag">
            <DevinSymbol className="library-footer-symbol" />
            {EVENT.hashtag} · {eventPlace}
          </span>
        </div>
      </footer>
      {uploadOpen && (
        <Modal title="Subí tu charla" onClose={() => setUploadOpen(false)}>
          <UploadContent onClose={() => setUploadOpen(false)} />
        </Modal>
      )}
    </div>
  );
}
