import React from "react";

function CoursesGrid(props) {
  const { courses } = props;
  return (
    <div className="card-container">
      {courses.length > 0 ? (
        courses.map((course) => (
          <div className="card">
            <p> {course.category}</p>
            <h2 className=".card-title">{course.title}</h2>
            <span >Difficulty: {course.difficulty}</span>
            <span className="card-price">Price: {course.price}</span>
          </div>
        ))
      ) : (
        <h2>No Courses Found</h2>
      )}
    </div>
  );
}

export default CoursesGrid;
