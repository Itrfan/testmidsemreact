import axios from "axios";

const API_URL = "http://localhost:5123";

/*
  INSTRUCTIONS:
  - create a constant API_URL that contains the base URL for the API
  - create a function fetchCourses that fetches the courses from the API
  - create a function fetchCategories that fetches the categories from the API
  - create a function fetchDifficulties that fetches the difficulties from the API
  - create a function fetchPrices that fetches the prices from the API
*/

export async function fetchCourses(search, category, difficulty, price) {
  const response = await axios.get(
    API_URL +
      "/courses" +
      (search === "" ? "" : "?search=" + search) +
      (category === "all"
        ? ""
        : search === ""
        ? "?category=" + category
        : "&category=" + category) +
      (difficulty === "all"
        ? ""
        : search === ""
        ? category === "all"
          ? "?difficulty=" + difficulty
          : "&difficulty=" + difficulty
        : category === "all"
        ? "?difficulty=" + difficulty
        : "&difficulty=" + difficulty) +
      (price === "all"
        ? ""
        : search === ""
        ? category === "all"
          ? difficulty === "all"
            ? "?price=" + price
            : "&price=" + price
          : difficulty === "all"
          ? "?price=" + price
          : "&price=" + price
        : category === "all"
        ? difficulty === "all"
          ? "?price=" + price
          : "&price=" + price
        : difficulty === "all"
        ? "?price=" + price
        : "&price=" + price)
  );
  return response.data;
}

export async function fetchCategories() {
  const response = await axios.get(API_URL + "/categories");
  return response.data;
}

export async function fetchDifficulties() {
  const response = await axios.get(API_URL + "/difficulties");
  return response.data;
}

export async function fetchPrices() {
  const response = await axios.get(API_URL + "/prices");
  return response.data;
}



