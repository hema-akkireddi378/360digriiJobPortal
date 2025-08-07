import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './HeaderPages/LandingPage';

import Header from './Header';
import Footer from './Footer';

import AboutUs from './HeaderPages/AboutUs';
import Register from './HeaderPages/Register';
import LoginPage from './HeaderPages/LoginPage';
import Spinner from './HeaderPages/Spinner';
import Home from './HeaderPages/Home';
import ContactUs from './FooterPages/ContactUs';
import MyProfile from './HeaderPages/MyProfile';
import TrackStatus from './HeaderPages/TrackStatus';

import Terms from './FooterPages/Terms';
import PrivacyPolicy from './FooterPages/PrivacyPolicy';
function App() {
  return (
    <BrowserRouter>
      <Header/>
      <Routes>
        <Route path="/" element={<LandingPage/>}></Route>

        <Route path="/AboutUs" element={<AboutUs/>}></Route>
        <Route path="/Register" element={<Register/>}></Route>
        <Route path="/LoginPage" element={<LoginPage/>}></Route>
        <Route path="/Home" element={<Home/>}></Route>
        <Route path="/Spinner" element={<Spinner/>}></Route>
        <Route path="/ContactUs" element={<ContactUs/>}></Route>
        <Route path="/MyProfile" element={<MyProfile/>}></Route>
        <Route path="/TrackStatus" element={<TrackStatus/>}></Route>

        <Route path="/Terms" element={<Terms/>}></Route>
        <Route path="/PrivacyPolicy" element={<PrivacyPolicy/>}></Route>
      </Routes>
      <Footer/>
    </BrowserRouter>
  )
}

export default App
