import React from "react";
import Link from "next/link";

const MainBanner = () => {
  return (
    <>
      <section className="main-banner-area main-banner-area-one">
        <div className="container-fluid">
          <div className="row align-items-center justify-content-center">
            <div className="col-lg-7">
              <div className="banner-text">
                <h1
                  data-aos="fade-in"
                  data-aos-duration="1200"
                  data-aos-delay="100"
                >

                  FTC Team
                  <br></br>
                  4654 Jellyfish
                </h1>

                <div
                  className="banner-btn"
                  data-aos="fade-in"
                  data-aos-duration="1200"
                  data-aos-delay="300"
                >
                  <Link href="/#features" className="default-btn">
                    Learn More
                  </Link>
                </div>
              </div>
            </div>

            <div className="col-lg-5">
             {/*Responsive Logo*/}
              <div className="banner-main-img banner-one-main-img"
                   data-aos="fade-in"
                   data-aos-duration="1200"
                   data-aos-delay="300"
              >
                <img src="/images/home-one/jellogo.png"
                  alt="Image"
                />
              </div>

              {/* Wide-Screen Logo*/}
              <div className="banner-img">
                <img
                  className="animate__animated animate__fadeInUp animate__fast"
                  src="/images/home-one/jellogo.png"
                  alt="Image"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Shape Images */}
        <div className="over-shape">
          <img src="/images/home-one/shape/animate1.png" alt="Image"/>
          <img src="/images/home-one/shape/animate2.png" alt="Image"/>
          <img src="/images/home-one/shape/animate3.png" alt="Image"/>
        </div>

        <div className="white-shape">
          <img src="/images/home-one/bottom-shape.png" alt="Image"/>
        </div>
      </section>
    </>
  );
};

export default MainBanner;
