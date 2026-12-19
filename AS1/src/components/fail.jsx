import React from "react";

function Fail({ student, grade }) {
  return (
    <div>
      <h3>Student Name: {student.name}</h3>
      <p>Marks: {student.marks}</p>
      <p>Grade: {grade}</p>
      <h4 style={{ color: "red" }}>
        Result: Failed
      </h4>
    </div>
  );
}

export default Fail;
