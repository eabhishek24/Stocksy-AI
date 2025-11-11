// src/index.js
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import {BrowserRouter , Routes , Route} from 'react-router-dom';
import 'react-toastify/dist/ReactToastify.css';
import { CookiesProvider } from "react-cookie";

import HomePage from './landing_page/home/HomePage';
import SignUp from './landing_page/signup/Signup';
import About from './landing_page/about/AboutPage';
import Product from './landing_page/product/ProductPage';
import Pricing from './landing_page/pricing/PricingPage';
import Support from './landing_page/support/SupportPage';
import Login from './landing_page/login/login'

import Navbar from './landing_page/NavBar';
import Footer from './landing_page/Footer';
import NotFound from './landing_page/NotFound';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
  <CookiesProvider> 
    <Navbar />
      <main>
        <Routes>
          <Route path = "/" element={<HomePage />}></Route>
          <Route path = "/signUp" element={<SignUp />}></Route>
          <Route path = "/about" element={<About />}></Route>
          <Route path = "/product" element={<Product />}></Route>
          <Route path = "/pricing" element={<Pricing />}></Route>
          <Route path = "/support" element={<Support />}></Route>
          <Route path = "/login" element={<Login />}></Route>

          <Route path = "*" element={<NotFound />}></Route>
        </Routes>
      </main>
    <Footer/>
  </CookiesProvider> 
  </BrowserRouter>
);