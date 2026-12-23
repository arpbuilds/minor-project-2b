const API_URL = "https://freeapi.pro/api/msearch";

export const searchMovies = async (movieName) => {
  const url = `${API_URL}?q=${encodeURIComponent(movieName)}`;
  const response = await fetch(url, { method: "GET" });

  if (!response.ok) {
    const error = new Error(
      `The movie service returned HTTP ${response.status}.`,
    );
    error.status = response.status;
    throw error;
  }

  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error(
      "The movie service returned invalid JSON. Please try again later.",
    );
  }

  if (!data || typeof data !== "object" || !Array.isArray(data.results)) {
    throw new Error(
      "The movie service returned an unexpected response. Please try again later.",
    );
  }

  return data;
};
