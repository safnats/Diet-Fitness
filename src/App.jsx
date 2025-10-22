
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Meals from './Pages/Meals'
import { Route, Routes, useLocation } from 'react-router-dom'
import AddM from './Pages/AddM'
import EditM from './Pages/EditM'
import Header from './componenets/Header'
import Footer from './componenets/Footer'
import Mealplan from './Pages/Mealplan'
import Exercies from './Pages/Exercies'
import AddE from './Pages/AddE'
import EditE from './Pages/EditE'





function App() {

  const location = useLocation();
  return (
    <>
    <Header/>
    <Routes>

        <Route   path='/' element={<Meals/>}/>
         <Route   path='/mealplan' element={<Mealplan/>}/>
        
        <Route   path='/addM' element={<AddM/>}/>
          <Route   path='/editM/:id' element={<EditM/>}/>
        <Route   path='/exercies' element={<Exercies/>}/>
        <Route   path='/addE' element={<AddE/>}/>
    <Route path='/editE/:id' element={<EditE />} />
        
        
        
      

    </Routes>
          {location.pathname === '/' && <Footer />}


    </>
  )
}

export default App
