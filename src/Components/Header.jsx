import { useState } from "react"

function Header({Count}) {

      const [show, setshow] = useState(false)

      const open = () => {
            setshow(true)
      }

        const close = () => {
            setshow(false)
      }


    return <div>

        <div className="bg-green-950 flex justify-between text-3xl text-white sm:px-16 px-8 py-7 items-center fixed w-[100%] top-0">
              <h1 className="font-bold">HANAD</h1>
              <div>
                    <ul className="sm:flex hidden gap-10">
                          <li>Home</li>
                          <li>About</li>
                          <li>Contact Us</li>
                    </ul>     
              </div>

              <i className="fa-solid fa-cart-shopping relative sm:ml-0 ml-16"><span className="absolute -top-6 text-2xl">{Count}</span></i>
              <div className="sm:hidden">
              <i style={{display: show === false? "block" : "none"}} onClick={open} className="fa-solid fa-bars"></i>
              <i style={{display: show === true? "block" : "none"}} onClick={close} className="fa-solid fa-xmark"></i>
              </div>
        </div>

            {/* mobile resposive */}
         <ul style={{display:show === true? "block" : ""}}  className="hidden gap-10 bg-gray-500 text-white text-center pt-26 pb-6  text-2xl">
                          <li>Home</li>
                          <li>About</li>
                          <li>Contact Us</li>
                    </ul>

    </div>
}

export default Header