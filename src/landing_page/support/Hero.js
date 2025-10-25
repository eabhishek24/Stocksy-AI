import React from 'react';

function Hero() {
    return ( 
        <div style={{ backgroundColor: '#387ED1' }} className='text-white p-5'>
            <div className='container'>

                <div className='row mb-4 align-items-center'>
                    <div className='col'>
                        <h4 className="fw-normal mb-0">Support Portal</h4>
                    </div>
                    <div className='col text-end'>
                        <a href="#" className="text-white text-decoration-none">Track Tickets</a>
                    </div>
                </div>

                <div className='row'>
                    <div className='col-md-7'>
                        <h1 className="fw-normal fs-2 mb-3">
                            Search for an answer or browse help topics
                            <br />
                            to create a ticket
                        </h1>
                        
                        <input 
                            type="text" 
                            className="form-control form-control-lg p-3" 
                            placeholder="Eg: how do i activate F&O, why is my order getting rejected..." 
                        />

                        <div className="mt-3">
                            <a href="#" className="text-white text-decoration-none me-3">Track account opening</a>
                            <a href="#" className="text-white text-decoration-none me-3">Track segment activation</a>
                            <a href="#" className="text-white text-decoration-none me-3">Intraday margins</a>
                            <a href="#" className="text-white text-decoration-none">Kite user manual</a>
                        </div>
                    </div>
                    
                    <div className='col-md-5 mt-4 mt-md-0 ps-md-5'>
                        <h3 className="fw-normal mb-3">Featured</h3>
                        <ul className="list-unstyled">
                            <li className="mb-2">
                                <a href="#" className="text-white text-decoration-none">1. Current Takeovers and Delisting - January 2024</a>
                            </li>
                            <li>
                                <a href="#" className="text-white text-decoration-none">2. Latest Intraday Leverages - MIS & CO</a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
     );
}

export default Hero;