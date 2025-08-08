import { useEffect, useState } from "react"
import axios from "axios"
function Boxes({onAdd}) {

    const [Data, setData] = useState([])

      const handlereadDate = () => {
    axios.get("https://fakestoreapi.com/products").then((response)=> {
      setData(response.data)

    })
  }

  useEffect(()=> {
    handlereadDate()

  }, [])


    return <div>
        {
            Data.map((item) => {
                return <div className="border-2 border-black rounded-2xl w-80 h-98 my-12">
              <div>

                <img className="rounded-2xl px-3 pt-3 h-56" src={item.image} alt="" />
                <div className="flex justify-between mx-3 mt-2 ">
                    <h2 className="text-[14px] text-green-950 semibold">{item.title}</h2>
                    <p className="text-2xl text-green-950 font-bold">${item.price}</p>
                </div> 
              </div>

              <button onClick={onAdd} className="bg-green-950 px-21 py-2 text-white text-2xl mx-3  mt-4 rounded-2xl">Add to cart</button>
              </div>


            })    
            
        }

    </div>
}

export default Boxes