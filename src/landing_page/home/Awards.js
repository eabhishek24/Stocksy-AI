import React from 'react';

function Awards() {
    return ( 
        <div className='container mt-5 '>
            <div className='row'>
                <div className='col-6 p-5'>
                    <img src='/media/images/largestBroker.svg' />
                </div>

                <div className='col-6 p-5 '>
                    <h1>Largest stock broker in India</h1>
                    <p className='mb-5'>2+ million Zerodha clients contribute to over 15% of all retail order volumes in India daily by Trading and Investing in:</p>
                    <div className='row '>
                        <div className='col-6 '>
                            <ul>
                                <li>Future and Options</li>
                                <li>Commodity Derivatives</li>
                                <li>Currency Derivatives</li>
                            </ul>
                        </div>
                        <div className='col-6 '>
                            <ul>
                                <li>Stocks and IPOs</li>
                                <li>Direct Mutual Funds</li>
                                <li>Bonds and Govt. Securities</li>
                            </ul>
                        </div>
                    </div> 
                    <img src="/media/images/pressLogos.png" style={{width:"91%"}}/>                   
                </div>
            </div>
        </div>
     );
}

export default Awards;