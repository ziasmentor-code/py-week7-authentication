import { BrowserRouter, Routes, Route } from "react-router-dom";
import Register from "./pages/register";
import Login from "./pages/login";
import Success from "./pages/success";

function App() {
  return (
    <BrowserRouter>
     <Routes>
  <Route path="/" element={<Login />} />
  <Route path="/login" element={<Login />} />  {/* add this */}
  <Route path="/register" element={<Register />} />
  <Route path="/success" element={<Success />} />
</Routes>
    </BrowserRouter>
  );
}

export default App;

