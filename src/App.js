
//import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
//import { AuthProvider } from './components/AuthContext' // Import AuthProvider
import Form from './components/Form';
import Skills from './components/Skills';
import Hero from './components/Home';
// import Navbar from './components/Navbar';
import Login from './components/Login';
import Signup from './components/Signup';
import Profile from './components/Profile';
import Roadmap from './components/roadmap';

function App() {
  return (
    <BrowserRouter> {/* Wrap everything with AuthProvider */}
        <div className="App">
          <Routes>
            <Route path="/path" element={<Form />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/gen_roadmap" element={<Roadmap />} />
            <Route path="/" element={
              <>
                {/* <Navbar /> */}
                <Hero />
              </>
            } />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
          </Routes>
          <ToastContainer
            position="top-right"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="light"
          />
        </div>
    </BrowserRouter>
  );
}

export default App;


