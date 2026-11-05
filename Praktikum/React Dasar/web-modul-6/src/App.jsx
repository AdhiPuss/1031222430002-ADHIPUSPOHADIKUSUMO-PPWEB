// import { useState } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
import './App.css'
import CardMahasiswa from './components/CardMahasiswa'
import Counter from './components/Counter';
import DaftarMahasiswa from './components/DaftarMahasiswa';

function App() {
  return (
    <>
      <CardMahasiswa nama="Adhi" nim="1031222430002" />
      <CardMahasiswa nama="Puspo" nim="1031222430002" />
      <CardMahasiswa nama="Hadikusumo" nim="1031222430002" />
      <br />
      <Counter />
      <DaftarMahasiswa/>  
    </>
  );
}

export default App
