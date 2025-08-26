import React from 'react';
import { Routes,Route } from 'react-router-dom';
import Home from './pages/Home';
import Result from './pages/Result';
import BuyCredit from './pages/BuyCredit';
import Navbar from './components/Navbar';
import { SignInButton } from '@clerk/clerk-react';
import { ToastContainer, toast } from 'react-toastify';



const App = () => {
  return (
    <div className='min-h-screen bg-slate-50'>
      <ToastContainer position='bottom-right'/>
      <Navbar/>
      <SignInButton/>
      <Routes>
        <Route path='/' element={<Home></Home>}></Route>
        <Route path='/result' element={<Result></Result>}></Route>
        <Route path='/buy' element={<BuyCredit></BuyCredit>}></Route>
      </Routes>
    </div>
  );
};

export default App;
