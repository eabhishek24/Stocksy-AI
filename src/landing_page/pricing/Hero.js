import React from 'react';

function Hero() {
    return ( 
        <div className='container text-center mt-5 mb-5'>
            
            <div className='row'>
                <div className='col-md-4 mb-3'>
                    <img src="/media/images/pricing0.svg" className="img-fluid" alt="Free equity delivery" />
                    
                    <h3 className="mt-3">Free equity delivery</h3>
                    <p className="text-muted" style={{ fontSize: '0.9rem' }}>
                        All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.
                    </p>
                </div>

                <div className='col-md-4 mb-3'>
                    <img src="/media/images/intradayTrades.svg" className="img-fluid" alt="Flat $20 intraday trades" />
                    
                    <h3 className="mt-3">Intraday and F&O trades</h3>
                    <p className="text-muted" style={{ fontSize: '0.9rem' }}>
                        Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades.
                    </p>
                </div>

                <div className='col-md-4 mb-3'>
                    <img src="/media/images/pricingMF.svg" className="img-fluid" alt="Free direct mutual funds" />
                    
                    <h3 className="mt-3">Free direct MF</h3>
                    <p className="text-muted" style={{ fontSize: '0.9rem' }}>
                        All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.
                    </p>
                </div>
            </div>
        </div>
     );
}

export default Hero;