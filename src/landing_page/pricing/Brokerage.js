import React from 'react';

function Brokerage() {
    return ( 
        <div className='container mt-5 mb-5'>
            <div className='row'>
                
                {/* --- Left Column (8 units) --- */}
                <div className='col-md-6'>
                    {/* 1. Made heading smaller and blue */}
                    <h2 className="text-primary mb-4">Brokerage calculator</h2>
                    
                    {/* 2. Used text-muted and smaller font size for the list */}
                    <ul className="list-unstyled text-muted" style={{ lineHeight: '1.8', fontSize: '0.9rem' }}>
                        <li>• Call & Trade and RMS auto-squareoff: Additional charges of ₹50 + GST per order.</li>
                        <li>• Digital contract notes will be sent via e-mail.</li>
                        <li>• Physical copies of contract notes, if required, shall be charged ₹20 per contract note. Courier charges apply.</li>
                        <li>• For NRI account (non-PIS), 0.5% or ₹100 per executed order for equity (whichever is lower).</li>
                        <li>• For NRI account (PIS), 0.5% or ₹200 per executed order for equity (whichever is lower).</li>
                        <li>• If the account is in debit balance, any order placed will be charged ₹40 per executed order instead of ₹20 per executed order.</li>
                    </ul>
                </div>

                {/* --- Right Column (4 units) --- */}
                {/* 3. Aligned text to the right on medium screens and up */}
                <div className='col-md-4 text-md-end'>
                    {/* 4. Changed heading to a styled link */}
                    <a href="#" className="text-primary" style={{ textDecoration: 'none', fontSize: '1.25rem' }}>
                        List of charges
                    </a>
                </div>
            </div>
        </div>
     );
}

export default Brokerage;