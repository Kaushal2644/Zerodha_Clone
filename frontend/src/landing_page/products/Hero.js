import React from 'react';
import {Link} from 'react-router-dom'

function Hero() {
    return ( 
        <div className='container border-bottom'>
            <div className='row text-center mt-5 p-3 mb-5' style={{color: "#424242"}}>
                <h1 className='fs-2'>Zerodha Products</h1>
                <p className='fs-5 mt-2 mb-3' >Sleek, modern, and intuitive trading platforms</p>
                <p className='fs-6 mx-3'>Check out our <Link style={{textDecoration: "none"}}>investment offerings →</Link></p>
            </div>
        </div>
     );
}

export default Hero;