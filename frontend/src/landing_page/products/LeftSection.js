import React from "react";

function LeftSection({
  imageUrl,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container">
      <div className="row p-5">
        <div className="col-5">
          <img src={imageUrl} alt="random" />
        </div>
        <div className="col-2"></div>
        <div className="col-5 p-3 mt-5">
          <h1 style={{color: "#424242"}}>{productName}</h1>
          <p>{productDescription}</p>
          <div>
            <a href={tryDemo}>Try Demo →</a>
            <a href={learnMore} style={{marginLeft: "50px"}}>Learn More →</a>
          </div>
          <div className="mt-3">
            <a href={googlePlay}>
              <img src="media/images/googlePlayBadge.svg" alt="googleplay" />
            </a>
            <a href={appStore} style={{marginLeft: "50px"}}>
              <img src="media/images/appstoreBadge.svg" alt="appstore" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeftSection;