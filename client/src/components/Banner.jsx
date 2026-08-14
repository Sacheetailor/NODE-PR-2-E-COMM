import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import "./Banner.css";

import banner1 from "../assets/banner-1.webp";
import banner2 from "../assets/banner-2.webp";
import banner3 from "../assets/banner-3.webp";

const Banner = () => {

  const banners = [

    banner1,

    banner2,

    banner3,

  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {

    const interval = setInterval(() => {

      setCurrentSlide((prev) =>
        prev === banners.length - 1 ? 0 : prev + 1
      );

    }, 3000);

    return () => clearInterval(interval);

  }, []);

  return (

    <section className="banner">

      <div
        className="banner-slider"
        style={{
          transform: `translateX(-${currentSlide * 100}%)`,
        }}
      >

        {

          banners.map((image, index) => (

            <div
              className="banner-slide"
              key={index}
            >

              <img
                src={image}
                alt={`Banner ${index + 1}`}
              />

              <div className="banner-content">

                <h1>

                  BIG FASHION SALE

                </h1>

                <h3>

                  Up To 70% OFF

                </h3>

                <p>

                  Explore Premium Fashion Collection

                </p>

                <Link to="/products">

                  Shop Now

                </Link>

              </div>

            </div>

          ))

        }

      </div>

      <div className="banner-dots">

        {

          banners.map((_, index) => (

            <span
              key={index}
              className={
                currentSlide === index
                  ? "active-dot"
                  : ""
              }
              onClick={() => setCurrentSlide(index)}
            ></span>

          ))

        }

      </div>

    </section>

  );

};

export default Banner;