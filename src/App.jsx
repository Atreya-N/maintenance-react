import {
  BrowserRouter,
  Routes,
  Route,
  Outlet
} from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";
import Machines from "./pages/Machines";

import "./App.css";

function Layout() {
  return (
    <div className = "app-layout">
      <Sidebar />
      <div className="main-area">
        <Header/>
        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element = {<Layout />}>
          <Route path = "/" element = {<Dashboard />} />
          <Route path="/machines" element={<Machines />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;