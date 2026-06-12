import { ImageSlider } from "./components/ImageSlider/ImageSlider";
import image1 from "./assets/images/image1.jpg";
import image2 from "./assets/images/image2.jpg";
import image3 from "./assets/images/image3.jpg";
import image4 from "./assets/images/image4.jpg";
import image5 from "./assets/images/image5.jpg";

function App() {
  const images = [image1, image2, image3, image4, image5]; // Length = 5 men index = max 4

  return (
    <>
      <ImageSlider imageArray={images} withAutoplay={false} />
    </>
  );
}

export default App;
