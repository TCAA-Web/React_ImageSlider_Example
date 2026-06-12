import style from "./ImageSlider.module.scss";
import { useCallback, useEffect, useState } from "react";
import arrowIcon from "../../assets/icons/icons8-arrow-100.png";

// React Image Slider Component
// Takes the props imageArray (array of all images) and withAutoplay (true / false if should autoplay)
export function ImageSlider({ imageArray, withAutoplay }) {
  const [sliderNumber, setSliderNumber] = useState(0);

  // Increment function
  // Adds one to the previous sliderNumber if sliderNumber is less then the imageArrays length
  // Else it resets sliderNumber to 0
  const increment = useCallback(() => {
    if (sliderNumber < imageArray.length - 1) {
      setSliderNumber((prev) => prev + 1);
    } else setSliderNumber(0);
  }, [sliderNumber, imageArray.length]);

  // Decrement function
  // Removes one from sliderNumber if sliderNumber is greater then 0
  // Else it resets it to imageArrays.length - 1 (the last index in an array)
  function decrement() {
    if (sliderNumber > 0) {
      setSliderNumber((prev) => prev - 1);
    } else setSliderNumber(imageArray.length - 1);
  }

  // Effect that attaches an interval to the window, if withAutoplay is true.
  // Then calls the increment function every 2 seconds.
  useEffect(() => {
    if (withAutoplay == true) {
      let interval = setInterval(() => {
        increment();
      }, 2000);

      return () => clearInterval(interval);
    }
  }, [increment, withAutoplay]);

  return (
    <section className={style.sliderContainer}>
      <img src={imageArray[sliderNumber]}></img>
      {withAutoplay == false && (
        <div className={style.sliderControls}>
          <button onClick={decrement}>
            <img src={arrowIcon} />
          </button>
          <button onClick={increment}>
            <img src={arrowIcon} />
          </button>
        </div>
      )}
    </section>
  );
}
