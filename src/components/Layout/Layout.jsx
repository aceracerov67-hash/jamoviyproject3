
import React from "react";
import { Outlet } from "react-router-dom";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";


const Layout = () => {
  return (
    <>
      <Header />
      <main className="main pt-16">
        <Outlet />
      </main>
      <Footer />
    </>
  );
};

export default Layout;
