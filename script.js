import { searchMovies } from "./api.js";

const searchForm = document.querySelector("#search-form");
const searchInput = document.querySelector("#movie-query");
const searchButton = document.querySelector("#search-button");
const statusMessage = document.querySelector("#status-message");
const resultsContainer = document.querySelector("#movie-results");

const setStatus = (message) => {
  statusMessage.textContent = message;
};

const addText = (parent, tagName, className, text) => {
  const element = document.createElement(tagName);
  element.className = className;
  element.textContent = text;
  parent.append(element);
  return element;
};

const validHttpUrl = (value) => {
  if (typeof value !== "string" || !value.trim()) return "";
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:"
      ? url.href
      : "";
  } catch {
    return "";
  }
};

const getRating = (movie) => {
  const ratingValue = movie.rating ?? movie.imdbRating;
  if (
    ratingValue === undefined ||
    ratingValue === null ||
    String(ratingValue).trim() === ""
  ) {
    return "Rating not available";
  }
  return `Rating: ${ratingValue}`;
};

const getDescription = (movie) => {
  const description = movie.overview ?? movie.description;
  return typeof description === "string" && description.trim()
    ? description.trim()
    : "Description not available";
};

const createMovieCard = (movie) => {
  const card = document.createElement("article");
  card.className = "movie-card";

  const posterUrl = validHttpUrl(movie.poster);
  const posterArea = document.createElement("div");
  posterArea.className = "poster-area";
  if (posterUrl) {
    const image = document.createElement("img");
    image.src = posterUrl;
    image.alt = movie.title ? `Poster for ${movie.title}` : "Movie poster";
    image.loading = "lazy";
    image.addEventListener(
      "error",
      () => {
        const fallback = document.createElement("span");
        fallback.className = "poster-fallback";
        fallback.textContent = "Poster unavailable";
        image.replaceWith(fallback);
      },
      { once: true },
    );
    posterArea.append(image);
  } else {
    const fallback = document.createElement("span");
    fallback.className = "poster-fallback";
    fallback.textContent = "Poster unavailable";
    posterArea.append(fallback);
  }
  card.append(posterArea);

  const details = document.createElement("div");
  details.className = "movie-details";
  addText(details, "h2", "movie-title", movie.title || "Title not available");
  addText(
    details,
    "p",
    "movie-year",
    movie.year ? `Release year: ${movie.year}` : "Release year not available",
  );
  addText(details, "p", "movie-rating", getRating(movie));
  addText(
    details,
    "p",
    "movie-cast",
    movie.cast ? `Cast: ${movie.cast}` : "Cast information not available",
  );
  addText(details, "p", "movie-description", getDescription(movie));

  const imdbUrl = validHttpUrl(movie.imdbUrl);
  if (imdbUrl) {
    const link = document.createElement("a");
    link.href = imdbUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "View on IMDb";
    details.append(link);
  }

  card.append(details);
  return card;
};

const renderMovies = (movies) => {
  resultsContainer.replaceChildren();
  movies.forEach((movie) => resultsContainer.append(createMovieCard(movie)));
};

searchForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const movieName = searchInput.value.trim();
  if (!movieName) {
    resultsContainer.replaceChildren();
    setStatus("Enter a movie title before searching.");
    searchInput.focus();
    return;
  }

  searchButton.disabled = true;
  resultsContainer.replaceChildren();
  setStatus("Loading movies…");

  try {
    const data = await searchMovies(movieName);
    const movies = data.results.filter(
      (item) =>
        item &&
        typeof item === "object" &&
        typeof item.type === "string" &&
        item.type.toLowerCase() === "movie",
    );

    if (movies.length === 0) {
      setStatus(
        data.results.length === 0
          ? `No results found for “${movieName}”. Try another title.`
          : "No movie results found. The matches were TV shows or did not include a movie type.",
      );
      return;
    }

    renderMovies(movies);
    setStatus(
      `${movies.length} movie${movies.length === 1 ? "" : "s"} found for “${movieName}”.`,
    );
  } catch (error) {
    resultsContainer.replaceChildren();
    if (error instanceof TypeError) {
      setStatus(
        "Could not connect to the movie service. Check your connection and try again.",
      );
    } else if (error.status === 400) {
      setStatus(
        "The search query was not accepted. Please enter a valid movie title.",
      );
    } else if (error.status === 404) {
      setStatus(`No results found for “${movieName}”. Try another title.`);
    } else if (error.status >= 500) {
      setStatus(
        "The movie service is temporarily unavailable. Please try again later.",
      );
    } else {
      setStatus(error.message || "Something went wrong. Please try again.");
    }
  } finally {
    searchButton.disabled = false;
  }
});
