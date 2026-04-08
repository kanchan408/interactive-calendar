import Calendar from "./components/Calendar";

function App() {
  return (
    <div style={{
      backgroundColor: "#f5f5f5",
      minHeight: "100vh",
      padding: "20px"
    }}>
      <h1 style={{ textAlign: "center" }}>📅 Interactive Calendar</h1>
      <Calendar />
    </div>
  );
}

export default App;