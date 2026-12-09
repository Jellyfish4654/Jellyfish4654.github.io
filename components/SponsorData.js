import React from "react";

const sponsorDataTier3 = [
  {
    name: "The Glen Schuster Memorial Fund",
    image: "/images/sponsors/schuster.png",
    imageWhite: "/images/sponsors/schuster-white.png",
    background: false,
  },
  // {
  //   name: "Gene Haas Foundation",
  //   image: "/images/sponsors/haas.png",
  //   url: "https://www.ghaasfoundation.org/",
  //   aosDelay: "400",
  // },
];

const sponsorDataTier2 = [
];

const sponsorDataTier1 = [
  {
    name: "SummerTech",
    image: "/images/sponsors/summertech.png",
    url: "https://www.summertech.net/",
  },
  {
    name: "TeachForth",
    image: "/images/sponsors/teachforth.png",
    url: "https://teachforth.org/",
  },
  {
    name: "Russian School of Math",
    image: "/images/sponsors/rsm.png",
    url: "https://www.mathschool.com/",
  },
];
const sponsorDataSupporterTier = [
  {
    name: "Mendel Optical Insight",
    image: "/images/sponsors/mendel.png",
    url: "https://mendelopticalinsight.com/",
  },
  {
    name: "Cerbone's Nut Free Bakery",
    image: "/images/sponsors/cerbones.png",
    url: "https://cerbonesnutfreebakery.com/",
  },
  {
    name: "SBG Home & Design",
    image: "/images/sponsors/sbg.png",
    url: "https://sbghome-design.com/",
  },
  {
    name: "Judi Sausen",
  },
];
const SponsorTier = ({sponsorData, large}) => (
  <>
    <div className="brand-area">
      <div className="container">
        <div className="brand-list">
          {sponsorData.map((value, i) => value.image ? (
            <div
              className="single-brand"
              // data-aos="fade-in"
              // data-aos-duration="1200"
              // data-aos-delay={value.aosDelay}
              key={i}
            >
              <a href={value.url} target="_blank" rel="noopener noreferrer">
                <img src={value.image} alt={value.name} style={large ? {maxHeight: "270px"} : {}} />
              </a>
            </div>
          ) : (
              <div
                  className="single-brand"
                  // data-aos="fade-in"
                  // data-aos-duration="1200"
                  // data-aos-delay={value.aosDelay}
                  key={i}
              >
                <a href={value.url} target="_blank" rel="noopener noreferrer">
                  {value.name}
                </a>
              </div>
          ))}
        </div>
      </div>
    </div>
  </>
);

const SponsorTier3 = () => <SponsorTier sponsorData={sponsorDataTier3} large/>;
const SponsorTier2 = () => <SponsorTier sponsorData={sponsorDataTier2}/>;
const SponsorTier1 = () => <SponsorTier sponsorData={sponsorDataTier1}/>;
const SupporterTier = () => <SponsorTier sponsorData={sponsorDataSupporterTier}/>;

export { SponsorTier1, SponsorTier2, SponsorTier3, SupporterTier, sponsorDataTier3, sponsorDataTier2, sponsorDataTier1, sponsorDataSupporterTier};
