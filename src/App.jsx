import { useState } from "react"
import Footer from "./Components/Footer"
import Header from "./Components/Header"
import Boxes from "./Pages/Boxes"
import SectionOne from "./Pages/SectionOne"

function App() {

  const [Plus, setPlus] = useState(0)

    const handleAdd = () => {
        setPlus(Plus+1)
    }

    
  return <div>

    <Header Count={Plus} />
    <SectionOne />
    <div className="sm:grid sm:grid-cols-3 justify-between sm:ml-40 ml-9">
    <Boxes onAdd={handleAdd} />
    <Boxes onAdd={handleAdd} />
    <Boxes onAdd={handleAdd} />
    <Boxes onAdd={handleAdd} />
    <Boxes onAdd={handleAdd} />
    <Boxes onAdd={handleAdd} />
    </div>
    <Footer />

  </div>

}

export default App