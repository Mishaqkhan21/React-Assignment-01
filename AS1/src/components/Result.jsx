
import React from "react";
import Pass from "./Pass";
import Fail from "./Fail";

function Result({ student }) {

  const { marks } = student;

  // Calculate grade
  let grade;

  if (marks >= 90 && marks <= 100) {
    grade = "A";
  } else if (marks >= 80) {
    grade = "B";
  } else if (marks >= 70) {
    grade = "C";
  } else if (marks >= 60) {
    grade = "D";
  } else if (marks >= 50) {
    grade = "E";
  } else {
    grade = "F";
  }

  // Conditional rendering
  if (marks >= 50 && marks <= 100) {
    return <Pass student={student} grade={grade} />;
  } else {
    return <Fail student={student} grade={grade} />;
  }
}

export default Result;

