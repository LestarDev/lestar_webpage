import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import MainPage from './pages/MainPage'
import OutletPage from './pages/OutletPage'


function App() {

  return (
    <BrowserRouter >
      <Routes >

          <Route path='/' element={<MainPage />} />
          <Route path='/404' element={<OutletPage />} />
          <Route path='*' element={<OutletPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
