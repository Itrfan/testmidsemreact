import React, { useState, useEffect } from "react";
import {
  fetchCourses,
  fetchCategories,
  fetchDifficulties,
  fetchPrices,
} from "./utils/api";
import CoursesGrid from "./components/CoursesGrid";
import Filters from "./components/Filters";
/*
  INSTRUCTION:
  - import fetchCourses, fetchCategories, fetchDifficulties, fetchPrices functions from the utils/api.js file
*/

function App() {
  /*
  INSTRUCTIONS:
  - use useState to store the data for the courses, categories, difficulties, and prices
  - use useState to store the data for the category, difficulty, price, search, and sort
  */
  const [courses, setCourses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [difficulties, setDifficulties] = useState([]);
  const [prices, setPrices] = useState([]);

  const [category, setCategory] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [price, setPrice] = useState("");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("");

  /*
  INSTRUCTIONS:
  - use useEffect to fetch the data for the courses using the fetchCourses function
  - use useEffect to fetch the data for the categories using the fetchCategories function
  - use useEffect to fetch the data for the difficulties using the fetchDifficulties function
  - use useEffect to fetch the data for the prices using the fetchPrices function
  */
  useEffect(() => {
    fetchCourses(search, category, difficulty, price, sortBy).then((data) =>
      setCourses(data)

    );
  }, [search, category, difficulty, price, sortBy]);

  useEffect(() => {
    fetchCategories().then((data) => setCategories(data));
  }, []);
  useEffect(() => {
    fetchDifficulties().then((data) => setDifficulties(data));
  }, []);
  useEffect(() => {
    fetchPrices().then((data) => setPrices(data));
  }, []);

  useEffect(() => {
    fetchPrices().then((data) => setPrices(data));
  }, []);


  

  const handleCategoryChange = (newCategory) => {
    setCategory(newCategory);
  };
  const handleDifficultyChange = (newDifficulty) => {
    setDifficulty(newDifficulty);
  };
    const handlePriceChange = (newPrice) => {
    setPrice(newPrice);
  };


  const handleSearchChange = (newSearch) => {
    setSearch(newSearch);
  };

  const handleSortChange = (newSort) => {
    setSortBy(newSort);
  };

  return (
    <div className="app">
      <h1>Top 20 Programming Courses</h1>
      {/*
      INSTRUCTIONS:
      - Add a search input for searching by title
      - Add a selector for filtering by category
      - Add a selector for filtering by difficulty
      - Add a selector for filtering by price
      - Add a selector for sorting
      */}
      <Filters
        onCategoryChange={handleCategoryChange}
        onDifficultyChange={handleDifficultyChange}
        onSearchChange={handleSearchChange}
        onPriceChange={handlePriceChange}
        onSortChange={handleSortChange}
        categories={categories}
        difficulties={difficulties}
        prices={prices}
        category={category}
        difficulty={difficulty}
        price={price}
        search={search}
        sortBy={sortBy}
      />
        
      

      {/*
      INSTRUCTIONS:
      - Display the courses in the following card format:
        - 3 columns in a row for desktop
        - 2 columns in a row for tablet
        - 1 column in a row for mobile
      - For each course, display the following information in the card:
        - Course category
        - Course title
        - Course difficulty
        - Course price
      - If no courses are found, display a message saying "No courses found"
      */}
      <CoursesGrid courses={courses} />
    </div>
  );
}

export default App;
