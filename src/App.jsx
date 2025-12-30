import { initFlowbite } from 'flowbite'
import Actors from './Components/Actors/Actors'
import VideoSubmitForm from './Components/VideoSubmitForm/VideoSubmitForm'
import UserVideosSlider from './Components/UserVideosSlider/UserVideosSlider'
import HeroSection from './Components/HeroSection/HeroSection'
import Introduction from './Components/Introduction/Introduction';
import EpisodesSection from './Components/EpisodesSection/EpisodesSection'
import Popup from './Components/Popup/Popup'
import PopupImg from "../src/images/popup-image.jpg"
import img1 from "../src/images/4.jpg"
import img2 from "../src/images/10.jpg"
import img3 from "../src/images/7.jpg"
import img4 from "../src/images/1.jpg"
import img5 from "../src/images/5.jpg"
import img6 from "../src/images/3.jpg"
import img7 from "../src/images/6.jpg"
import img8 from "../src/images/11.jpg"
import img9 from "../src/images/9.jpg"
import img10 from "../src/images/2.jpg"
import img11 from "../src/images/8.jpg"
import './App.css'

// Actors names
const namesArray = [
  "امید علیزاده","مهشید عطایی","حمید جوان","مگ بی","ماهو","حامد بدیعی","کائن","شالو","طاهر","جانان غلامی","غزل باقری",
] 


function App() {
  return (
    <>
      <div className='container px-2' dir='rtl'>
        <Popup imageSrc={PopupImg}/>
        <HeroSection />
        <EpisodesSection />
        <Actors actorPhoto={[img1, img2, img3, img4, img5, img6, img7, img8, img9, img10, img11]}
        actorNames={namesArray}/>
        <Introduction />
        <UserVideosSlider />
        <VideoSubmitForm />
      </div>
    </>
  )
}

export default App
