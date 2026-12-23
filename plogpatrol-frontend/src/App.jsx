import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import DonorMain from "./pages/DonorMain";
import DonateGoods from "./pages/DonateGoods";
import DonateCash from "./pages/DonateCash";
import ViewProfile from "./pages/ViewProfile";
import EditProfile from "./pages/EditProfile";
import Gallery from "./pages/Gallery";
import EventPhotos from "./pages/EventPhotos";

function App() {
  return (
    <Router>
      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/donor-main" element={<DonorMain />} />
        <Route path="/donate-goods" element={<DonateGoods />} />
        <Route path="/donate-cash" element={<DonateCash />} />
        <Route path="/profile" element={<ViewProfile />} />
        <Route path="/edit-profile" element={<EditProfile />} />
        

        <Route path="*" element={<h2>Page Not Found</h2>} />

      </Routes>
    </Router>
  );
}

export default App;