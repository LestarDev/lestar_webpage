import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import MainPage from './pages/MainPage'
import OutletPage from './pages/OutletPage'
import TypePage from './pages/TypePage'


function App() {

  return (
    <BrowserRouter >
      <Routes >

          <Route path='/' element={<MainPage />} />
          <Route path='/kup' element={<TypePage typeOfPage='choose' />} />
          <Route path='/kup/strona-internetowa' element={<TypePage typeOfPage='webpage' />} />
          <Route path='/kup/testy-penetracyjne' element={<TypePage typeOfPage='pentesting' />} />
          <Route path='/kup/cyberbezpieczeństwo' element={<TypePage typeOfPage='cybersecurity' />} />


          <Route path='/404' element={<OutletPage />} />
          <Route path='*' element={<OutletPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
