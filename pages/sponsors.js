import React from "react";
import Navbar from "../components/navigation/Navbar";
import PageBanner from "../components/shared/PageBanner";
import {
    SponsorTier1,
    SponsorTier2,
    SponsorTier3,
    SupporterTier,
    sponsorDataTier3,
    sponsorDataTier2,
    sponsorDataTier1,
    sponsorDataSupporterTier,
} from "../components/SponsorData";
import Footer from "../components/navigation/Footer";

export default function SponsorPage() {
  return (
    <>
      <Navbar />

      <PageBanner
        pageTitle="Thank You to Our Sponsors!"
        homePageUrl="/"
        homePageText="Home"
        activePageText="Sponsors"
      />

      <div>
        <h2 style={{ marginTop: '20px', marginLeft: '20px', marginBottom: '20px'}}>Interested in sponsoring? Check out the guide, then email us!<a href="https://drive.google.com/file/d/10u1IF55yLsT0nBONFSl4YvVHGEWgsEap/view" target="_blank" rel="noreferrer noopener"><button style={{margin: '20px'}} className="default-btn">Sponsor Guide</button></a></h2>
          {sponsorDataTier3.length > 0 && <>
              <h2 className="sponsor-header" style={{ marginTop: '20px', marginLeft: '20px' }}>Tier 3 Sponsors</h2>
              <SponsorTier3 />
          </>}

          {sponsorDataTier2.length > 0 && <>
              <h2 className="sponsor-header" style={{ marginTop: '20px', marginLeft: '20px' }}>Tier 2 Sponsors</h2>
              <SponsorTier2 />
          </>}

          {sponsorDataTier1.length > 0 && <>
              <h2 className="sponsor-header" style={{ marginTop: '20px', marginLeft: '20px' }}>Tier 1 Sponsors</h2>
              <SponsorTier1 />
          </>}

          {sponsorDataSupporterTier.length > 0 && <>
              <h2 className="sponsor-header" style={{ marginTop: '20px', marginLeft: '20px' }}>Supporters</h2>
              <SupporterTier />
          </>}
      </div>

      {/* <div className="pb-50">
        <h2 className="sponsor-header" style={{ marginTop: '20px', marginLeft: '20px' }}>Partners</h2>
        <PartnerTier />
      </div> */}

      <Footer />
    </>
  );
}
