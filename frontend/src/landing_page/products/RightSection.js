import React from "react";

function RightSection({
  imageUrl,
  productName,
  productDescription,
  learnMore
}) {
  return (
    <div className="container">
      <div className="row p-5">
        <div className="col-5 p-3 mt-5">
          <h1 style={{ color: "#424242" }}>{productName}</h1>
          <p>{productDescription}</p>
            <a href={learnMore} style={{textDecoration:"none"}}>
              Learn More →
            </a>
        </div>
        <div className="col-2"></div>
        <div className="col-5">
          <img src={imageUrl} alt="random" />
        </div>
      </div>
    </div>
  );
}

export default RightSection;