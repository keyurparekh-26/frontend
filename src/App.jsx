import React from "react";
import { Route, Routes } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import AboutUs from "./pages/AboutUs";
import Appointmentpage from "./pages/Appointmentpage";
import Servicespage from "./pages/Servicespage";
import Servicedetailspage from "./pages/Servicedetailspage";
import MyAccount from "./pages/MyAccount";
import Contact from "./pages/Contact";

import ScrollMotionLayout from "./ScrollMotionLayout";
import ScrollToTop from "./ScrollToTop";

const App = () => {
  return (
    <>
      {/* SCROLL TOP */}
      <ScrollToTop />

      <Navbar />

      <ScrollMotionLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/appointment" element={<Appointmentpage />} />
          <Route path="/services" element={<Servicespage />} />
          <Route
            path="/service-details"
            element={<Servicedetailspage />}
          />
          <Route path="/my-account" element={<MyAccount />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </ScrollMotionLayout>

      <Footer />
    </>
  );
};

export default App;