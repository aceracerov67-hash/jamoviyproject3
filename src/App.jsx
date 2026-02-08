import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import Home from "./pages/Home/Home";
import Blog from "./pages/Blog/Blog";
import Template from "./pages/Tepmlate/Template"
import Login from "./pages/Login/Login";
import Acces from "./pages/Acces/Acces";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="blog" element={<Blog />} />
          <Route path="template" element={<Template />} />
          <Route path="login" element={<Login />} />
          <Route path="access" element={<Acces />} />
        </Route>
      </Routes>
    </Router>
  );
};

export default App;
