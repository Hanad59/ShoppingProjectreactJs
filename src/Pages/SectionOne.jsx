import img from "../images/image.png"
function SectionOne() {
    return <div>

        <div className="sm:flex justify-between sm:mx-14 mx-6 mt-30 mb-10">
              <div className="sm:mt-20">
                   <h1 className="text-green-950 sm:text-5xl text-3xl font-bold sm:w-150 pb-7">Best Place For Shopping In Your Area</h1>
                   <p className="text-green-950 sm:w-150 text-2xl pb-7">We got you you everything that you need. Vist Us any where and any time.</p>
                   <button className="bg-green-950 px-12 py-4 text-2xl text-white rounded-lg">Explore More</button>
              </div>
              <img className="rounded-lg w-130 h-90 mt-10" src={img} alt="" />
        </div>

    </div>
}

export default SectionOne