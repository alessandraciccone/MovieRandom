import "./App.css";
import { Routes, Route } from "react-router-dom";
import Home from "./component/Home.jsx";
import RandomMovie from "./component/RandomMovie.jsx";
import Footer from "./component/Footer.jsx";
function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/random" element={<RandomMovie />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
