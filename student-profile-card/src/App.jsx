function Student(props) {
  return (
    <div>
      <h2>{props.name}</h2>
      <p>Department: {props.department}</p>
      <p>Year: {props.year}</p>
    </div>
  );
}

function App() {
  return (
    <div>
      <h1>Student Profile</h1>

      <Student
        name="Yogita"
        department="CSE - AI & ML"
        year="Third Year"
      />
    </div>
  );
}

export default App;