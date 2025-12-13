import { useState } from 'react'
import { BrowserRouter , Routes , Route} from 'react-router-dom';
import './App.css'
import './index.css'
import Hero from './components/hero'
import Navbar from './components/Navbar'
import Culture from './components/Culture'
import Natural from './components/Natural'
import Footer from './components/Footer'
import Contact from './components/contact'


function App() {
   const [contactOpen, setContactOpen] = useState(false) ;
  const [count, setCount] = useState(0)
  


  // return(<BrowserRouter>
  //     <Routes>
  //       <Route path='/' element={<}/>
  //     </Routes>
  // </BrowserRouter>);

  return (<>

   
  <Hero openContact={ () => setContactOpen(true)}/>
  <Navbar/>
  <Culture/>
  <Natural/>
  <Footer/>
  { contactOpen && (
            <Contact closeContact={ () => setContactOpen(false)} />
  ) }
 

 
  </>);
}

export default App
