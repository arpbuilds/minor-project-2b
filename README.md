
# Movie Search App

A web application for searching movies and viewing their available information using the CineSter API. The application is built with HTML, CSS and Vanilla JavaScript.

## Features

- Search movies by title.
- Submit searches using the Search button or Enter key.
- Display matching movie results.
- Show movie posters, titles and release years.
- Display ratings, cast information and descriptions when available.
- Provide an IMDb link when available.
- Handle missing posters and unavailable movie information.
- Display loading, error and no-results messages.
- Responsive layout for desktop, tablet and mobile devices.

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- JavaScript Modules
- Fetch API

## API Integration

This application uses the CineSter Movie Search API provided by FreeAPI.

**API Endpoint:**

```text
https://freeapi.pro/api/msearch?q={movie title}
```

The API does not require an API key or account registration.

### How It Works

1. The user enters a movie title in the search field.
2. The application sends a GET request to the CineSter API.
3. The API returns matching movie information in JSON format.
4. JavaScript processes the response and filters results by movie type.
5. The matching movies are displayed dynamically on the page.

The API provides fields such as:

- `id`
- `title`
- `type`
- `year`
- `cast`
- `poster`
- `watchUrl`
- `imdbUrl`

Ratings and descriptions are displayed when available in the API response. Missing information is handled with appropriate fallback messages.

The application does not stream or embed movies.

### API Source

- [CineSter API Documentation](https://freeapi.pro/movies)
- [FreeAPI Terms and Conditions](https://freeapi.pro/terms)

CineSter is a third-party movie search service and is not an official IMDb API.

## Getting Started

### Requirements

- A modern web browser.
- Python installed for running a local development server.
- An active internet connection to fetch movie information.

### Run Locally

1. Clone or download the repository.
2. Open the project folder in your terminal.
3. Start a local server:

```bash
python3 -m http.server 8000
```

4. Open the following URL in your browser:

```text
http://localhost:8000
```

5. Enter a movie title and click **Search** to view the results.

A local server is recommended because the application uses JavaScript ES modules.

## Project Structure

```text
movie-search-app/
│
├── index.html
├── style.css
├── api.js
├── script.js
└── README.md
```

## Implementation

- `index.html` – Defines the application structure.
- `style.css` – Handles styling and responsive layouts.
- `api.js` – Manages API requests and response validation.
- `script.js` – Handles search functionality, DOM manipulation and result rendering.
- `README.md` – Contains project documentation.
