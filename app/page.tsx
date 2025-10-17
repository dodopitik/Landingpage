import Footer from "@/components/Footer"
import Hero from "@/components/Hero"
import { Navbar } from "@/components/Navbar"




const Home = () => {
  return (
    <div className='min-h-[100dvh] max-w-full mx-auto grid grid-rows-[auto_1fr_auto] overflow-hidden'>
     <Navbar/>
     <main className="h-full overflow-hidden">
     <Hero/>
     </main>
      <Footer/>
    </div>
  )
}

export default Home