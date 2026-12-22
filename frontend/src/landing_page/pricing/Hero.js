import React from 'react';

function Hero() {
    return ( 
        <div className='container'>
            <div className='row text-center' style={{color:"#424242", padding: "100px 20px 100px 20px"}}>
                <h1 >Charges</h1>
                <p className='text-muted mt-2 mb-4'>List of all charges and taxes</p>
            </div>
            <div className='row text-center'>
                <div className='col-4'>
                    <img src='media/images/pricing0.svg' alt=''/>
                    <h2 className='mb-5'>Free equity delivery</h2>
                    <p style={{color: "#666666"}}>All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.</p>
                </div>
                <div className='col-4'>
                    <img src='media/images/intradayTrades.svg' alt=''/>
                    <h2 className='mb-5'>Intraday and F&O trades</h2>
                    <p style={{color: "#666666"}}>Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades.</p>
                </div>
                <div className='col-4'>
                    <img src='media/images/pricing0.svg' alt=''/>
                    <h2 className='mb-5'>Free direct MF</h2>
                    <p style={{color: "#666666"}}>All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.</p>
                </div>
            </div>
        </div>
     );
}

export default Hero;