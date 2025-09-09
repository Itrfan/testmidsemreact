import React from "react";

function Filters(props) {
  const {
    search,
    category,
    categories,
    difficulty,
    difficulties,
    price,
    prices,
    sortBy,
    onSearchChange,
    onCategoryChange,
    onDifficultyChange,
    onPriceChange,
    onSortChange,
  } = props;
  return (
    <div className="filters">
      {/* INSTRUCTION: Add a text input for searching by name */}
      <input
        type="search"
        label="Search by title"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
      />

      {/* INSTRUCTION: Add a select field for filtering by type */}
      <select
        value={category}
        onChange={(e) => onCategoryChange(e.target.value)}
      >
        <option value="all">All Categories</option>
        {categories.map((category) => (
          <option value={category}>{category}</option>
        ))}
      </select>
      <select
        value={difficulty}
        onChange={(e) => onDifficultyChange(e.target.value)}
      >
        <option value="all">All Difficulties</option>
        {difficulties.map((difficulty) => (
          <option value={difficulty}>{difficulty}</option>
        ))}
      </select>
      <select value={price} onChange={(e) => onPriceChange(e.target.value)}>
        <option value="all">All Prices</option>
        {prices.map((price) => (
          <option value={price}>{price}</option>
        ))}
      </select>
      <select value={sortBy} onChange={(e) => onSortChange(e.target.value)}>
        <option value="">No Sorting</option>
        <option value="title">Sort by Title</option>
        <option value="difficulty">Sort by Difficulty</option>
      </select>
    </div>
  );
}

export default Filters;
