import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import TList from "./pages/List";
import TDetails from "./pages/Details";
import CrTask from "./pages/Create";
import "./styles/main.css";

function App(){

  return(
    <BrowserRouter>

        <nav className="navbar">        
          <div className="nav-links">
            <Link to="/">Home</Link>
          </div>
        </nav>

      <Routes>
        
        <Route path="/" element={<TList />}></Route>
        <Route path="/tasks/:id" element={<TDetails />}></Route>
        <Route path="/create" element={<CrTask />}></Route>

      </Routes>

    </BrowserRouter>
  );
}


export default App;
