import { devinForSoloFoundersDeck } from "./devin-for-solo-founders/deck";
import { turnoDeNocheDeck } from "./turno-de-noche/deck";
import { speaker3Deck } from "./speaker-3/deck";
import { speaker4Deck } from "./speaker-4/deck";
import { speaker5Deck } from "./speaker-5/deck";

/**
 * Agenda order. The opening deck and the library both read it.
 * Each speaker owns one slot: replace the placeholder deck in your folder,
 * or add your talk here in the same pull request as its folder.
 */
export const talkDecks = [devinForSoloFoundersDeck, turnoDeNocheDeck, speaker3Deck, speaker4Deck, speaker5Deck];
