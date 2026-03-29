import { Suspense } from 'react';
import './App.css'
import Banner from './components/Banner/Banner'
import Navbar from './components/Navbar/navbar'
import Players from './components/Players/Players';
import { useState } from 'react';


const fetchPlayer = async()=>{
  const res = await fetch('/data.json');
  return res.json();
}
const playersPromise = fetchPlayer();


function App() {
  const [coin, setCoin] = useState()
  return (
    <>
    <Navbar></Navbar>
    <Banner></Banner>
    <Suspense fallback={<span className="loading loading-spinner text-info flex mx-auto mt-5"></span>}>
      <Players playersPromise={playersPromise}></Players>
    </Suspense>
     
    </>
  )
}

export default App
