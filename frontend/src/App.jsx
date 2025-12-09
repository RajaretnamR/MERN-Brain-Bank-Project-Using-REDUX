import { BrowserRouter , Routes ,Route, Router } from "react-router-dom"
import Home from "../pages/Home";
import Navbar from "./components/Navbar"
import Favorties from ".././pages/Favorites";
import Stats from ".././pages/Stats";



const App = () => {
  return (


    <BrowserRouter>
         <div className="min-h-screen bg-gray-200">
          <Navbar/>

        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/Favorites" element={<Favorties/>}/>
            <Route path="/stats" element={<Stats/>}/>
          </Routes>
        </main>


         </div>

    </BrowserRouter>
  )
}

export default App




