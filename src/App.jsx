import './index.css'
import Features from './components/features/Features'
import Testimonials from './components/testimonials/Testimonials'
import Navbar from './components/navbar/Navbar'
import Footer from './components/footer/Footer'
import Hero from './components/hero/Hero'
import Pricing from './components/pricing/Pricing'


function App() {

  return (
    <>
      <div className='min-h-screen bg-slate-950 text-white overflow-hidden'>
        
        <Navbar />
        <Hero />
        <Features />
        <Pricing />
        <Testimonials />
        <Footer />

      </div>
    </>
  )
}

export default App
