function App() {
  return (
    <>
    <div className="w-[800px] hero-bg relative flex flex-row items-center m-100 mt-50 p-2">
    <div className="w-1/2 flex flex-col">
      <h1 className="w-full text-blue-900 text-center font-bold text-2xl">Book a trip with us</h1>
      <p className="text-blue-800 text-xl pl-9">Are you ready to transform your life, achieve your goals, and make a positive changes? It all starts with taking with taking action. Embrance the opportunity to seize your furture now.
      </p>
    </div>
    <div className="w-1/2 flex flex-col">
      <h1 className="w-full text-center font-bold text-2xl">Get 40% OFF on your first trip</h1>
      <p className="text-purple-300 text-xl pl-9">join out community and be the first to know abouyt the lastes new, offers, exciting content.</p>
      <input type="email" placeholder="@ Your email address" className="w-full mt-4 px-4 py-2 rounded-lg border border-gray-300 text-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500" />
      <p className="w-full text-red-500 text-center text-gray-300 mt-2 text-sm">Claim offer</p>
      
      
      </div>
    </div>

    
  
    </>

  )
}
export default App