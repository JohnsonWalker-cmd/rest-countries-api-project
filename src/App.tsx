import Header from './components/Header'
import Searchbar from './components/Searchbar';
import Filter from './components/Filter';
import Countries from './components/Countries';
import CountryDetails from './components/CountryDetails';
import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import type { Region } from './types';

export default function App(){

  const [getCountry , setGetCountry] = useState('');
  const [ selectedRegion , setSelectedRegion] = useState<Region | ''>('');
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('theme') === 'dark');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  return (
    <Router>
      <div className="min-h-screen bg-white dark:bg-gray-800">
        <Header darkMode={darkMode} setDarkMode={setDarkMode}/>
        
        <Routes>
          <Route
            path='/'
            element={
              <div className='dark:bg-gray-900'>
                <div className='flex md:justify-between md:items-center flex-col md:flex-row'>
                  <Searchbar getCountry={getCountry} setGetCountry={setGetCountry}/>
                  <Filter selectedRegion={selectedRegion} setSelectedRegion={setSelectedRegion}/>
                </div>
                <Countries getCountry={getCountry} selectedRegion={selectedRegion}/>
              </div>
            }
          />
            
              <Route path='/country/:name' element={
                <div className="min-h-screen dark:bg-gray-800">
                  <CountryDetails/>
                </div>
                }
                />
        </Routes>
      </div>
    </Router>
  )
}