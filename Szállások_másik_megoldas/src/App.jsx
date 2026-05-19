import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ListHotels from './ListHotels';
import SingleHotel from './SingleHotel';
import NewHotel from './NewHotel';

function App() {

  return (
    <>
      <BrowserRouter>


      <Routes>
        <Route path="/" element={<ListHotels />} />
        <Route path="/data/:id" element={<SingleHotel />} />
        <Route path="/uj-szallas" element={<NewHotel />} />
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
