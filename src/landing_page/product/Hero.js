import React from 'react';

function Hero() {
    return ( 
        <div className='container'>
            <div className='row text-center my-5 fs-5' style={{lineHeight:"2"}}>
                <h2>Technology</h2>
                <p className='text-muted'>Sleek, modern, and intuitive trading platforms</p>
                <p style={{ fontSize: '0.9rem' }}>
                Check out our <a href="" style={{ textDecoration: "none" }}>Investment offering</a>
                </p>
            </div>

            <hr />
            
        </div>
     ); 
}

export default Hero;
