import React from 'react';

function Hero() {
    return (
      <section className="container-fluid" id="supportHero">
        {/* Changed mb-5 to mb-0 to remove the bottom margin completely */}
        <div className="p-5 mt-5" id="supportWrapper">
          <h4>Support Portal</h4>
          <a className="btn btn-primary" href="#" role="button" id="myTic">
            My tickets
          </a>
        </div>
        
        <div className="row p-5">
          <div className="col-6 p-5">
            <h2 className='fs-3'>
              Search for an answer of browes help topics to create a ticket
            </h2>
            <div className="input-group mb-3">
              <input
                type="text"
                className="form-control"
                placeholder="Eg: How do I activate F&O, why is my order get rejected.."
                aria-describedby="basic-addon1" style={{height: "60px", width: "100%", borderRadius: "5px"}}
              /><br/><br/><br/>
              <a href='' style={{color: "white"}}>Tracking acount opening</a>&nbsp;&nbsp;
              <a href='' style={{color: "white"}}>Track segment activation</a>&nbsp;&nbsp;
              <a href='' style={{color: "white"}}>Intraday margins</a>&nbsp;&nbsp;
              <a href='' style={{color: "white"}}>Kite user manual</a><br/>
            </div>
          </div>
          <div className="col-6 p-5">
            <h2 className='fs-3'>Featured</h2>
            <a href='' style={{color: "white"}}>Current Takeovers and Delisting – July 2026</a><br/><br/>
            <a href='' style={{color: "white"}}>Latest Intraday leverages and Square-off timings</a><br/>
          </div>
        </div>
      </section>
    );
}

export default Hero;