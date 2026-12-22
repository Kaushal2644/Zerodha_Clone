import React from 'react';
import { Link } from 'react-router-dom';

function Team() {
    return ( 
        <div className='container'>
            <div className='row border-top p-5'>
                <h2 className='text-center ' style={{color: "#424242", marginBottom:"20px"}}>People</h2>
            </div>
            <div className='row'>
                <div className='col-6 p-5 text-center'>
                    <img src='media/images/nithinKamath.jpg' alt='Founder' style={{borderRadius:"100%", width: "50%"}}/>
                    <h5 className='mt-4' style={{color: "#424242"}}>Nithin Kamath</h5>
                    <p style={{color: "#666666"}}>Founder, CEO</p>
                </div>
                <div className='col-6 p-5 text-muted fs-5'>
                    <p>Nithin bootstrapped and founded Zerodha in 2010 to overcome the hurdles he faced during his decade long stint as a trader. Today, Zerodha has changed the landscape of the Indian broking industry.</p>
                    <p>He is a member of the SEBI Secondary Market Advisory Committee (SMAC) and the Market Data Advisory Committee (MDAC).</p>
                    <p>Playing basketball is his zen.</p>
                    <p>Connect on <Link>Homepage</Link> / <Link>TrandingQnA</Link> / <Link>Twitter</Link></p>
                </div>
            </div>
        </div>
    );
}

export default Team;