import { BrowserRouter , Route,  Routes } from "react-router"
import Navbar from '../Components/Navbar'
import Assignment1 from "../Components/Assignment1/ReactPlayGround"
import Assignment2 from "../Components/Assignment2/EmojiCounterGame"
import Assignment3 from "../Components/Assignment3/Assignment3"
import Assignment4 from "../Components/Assignment4/Assignment4"
import Assignment5 from "../Components/Assignment5/Assignment5"
import Assignment6 from "../Components/Assignment6/Assignment6"
import Assignment7 from "../Components/Assignment7/Assignment7"
import Assignment8 from "../Components/Assignment8/RandomJokeGene"
import FinalProject from "../Components/FinalProject/FinalProject"

function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<Assignment1 />}></Route>
          <Route path='/assignment2' element={<Assignment2 />}></Route>
          <Route path='/assignment3' element={<Assignment3 />}></Route>
          <Route path='/assignment4' element={<Assignment4 />}></Route>
          <Route path='/assignment5' element={<Assignment5 />}></Route>
          <Route path='/assignment6' element={<Assignment6 />}></Route>
          <Route path='/assignment7' element={<Assignment7 />}></Route>
          <Route path='/assignment8' element={<Assignment8 />}></Route>
          <Route path='/finalproject' element={<FinalProject />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
