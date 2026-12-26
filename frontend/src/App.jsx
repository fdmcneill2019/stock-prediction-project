import "./assets/css/style.css";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Main from "./components/Main";
import RegistrationView from "./components/RegistrationView";
import LoginView from "./components/LoginView";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Main />} />
          <Route path="/register" element={<RegistrationView />} />
          <Route path="/login" element={<LoginView />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  );
}

export default App;
