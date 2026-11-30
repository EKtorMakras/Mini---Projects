import { getDomElement } from "./utils.js";

export const dom = {
  root: document.documentElement,
  bookingSeats: null,
  bookingSeatsWrapper: getDomElement(".booking__seats"),
  count: getDomElement("#count"),
  total: getDomElement("#total"),
  movieSelect: getDomElement(".movie-select__input"),
};
