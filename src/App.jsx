import React from 'react'

import Banner from './Component/Home/Banner'
import Herosection from './Component/Home/Herosection'
import Testimonials from './Component/Home/Testimonials'
import Gallery from './Component/Home/Gallery'
import Location from './Component/Home/Location'
import Amenities from './Component/Home/Amenities'
import Footer from './Component/Home/Footer'
import Contact from './Component/Home/Contact'
import About from './Component/Home/About'

function App() {
  return (
  
  <>
  
    {/* // <div>
    //  <Banner/>
    //  <Herosection/>
    //  <Testimonials/>
    //  <Gallery/>
    //  <Location/>
    //  <Amenities/>
    //  <Contact/>
    //  <Footer/>
    // </div> */}



<section id="banner">
  <Banner />
</section>

<section id="hero">
  <Herosection />
</section>

<section id="testimonials">
  <Testimonials />
</section>

<section id="gallery">
  <Gallery />
</section>

<section id="location">
  <Location />
</section>

<section id="amenities">
  <Amenities />
</section>

<section id="about">
 <About/>
</section>
<section id="contact">
  <Contact />
</section>

<Footer />
</>
  )
}

export default App