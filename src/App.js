import React from 'react';
import './App.css';
import Footer from './components/Footer';
import Header from './components/Header';
import CampsitesList from './features/campsites/CampsitesList.js';
import { CAMPSITES } from './app/shared/CAMPSITES';

function App() {
  return (
    <div className="App">
     <Header />
      <CampsitesList campsite={CAMPSITES[0]} />
      <Footer/>
    </div>
  );
}

export default App;
