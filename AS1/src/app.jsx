import React from "react";
import Result from "./components/Result";

function App() {

  const students = [
    { id: 1, name: "Ali", marks: 95 },
    { id: 2, name: "basit", marks: 85 },
    { id: 3, name: "ahsan", marks: 75 },
    { id: 4, name: "shehzal", marks: 65 },
    { id: 5, name: "huzaifa", marks: 45 },
    { id: 6, name: "ayan", marks: 55 }
  ];

  return (
    <div>
      <h1>Students Result Portal</h1>

      {students.map((student) => (
        <div key={student.id}>
          <Result student={student} />
          <hr />
        </div>
      ))}

    </div>
  );
}

export default App;

