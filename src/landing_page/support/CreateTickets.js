import React from 'react';

function CreateTickets() {
    return ( 
        <div className='container mt-5 mb-5'>
            
            {/* --- Main Title --- */}
            <div className="row">
                <div className="col-12 mb-5">
                    <h2 className="fs-2">To create a ticket, select a relevant topic</h2>
                </div>
            </div>

            {/* --- Link Columns: Row 1 --- */}
            <div className='row'>
                
                {/* --- Column 1: Account Opening --- */}
                <div className='col-md-4'>
                    <h4 className="mb-3">
                        <i className="fas fa-plus me-2"></i> Account Opening
                    </h4>
                    
                    <ul className="list-unstyled">
                        <li className="mb-2"><a href="#" className="text-decoration-none text-primary">Online Account Opening</a></li>
                        <li className="mb-2"><a href="#" className="text-decoration-none text-primary">Offline Account Opening</a></li>
                        <li className="mb-2"><a href="#" className="text-decoration-none text-primary">Company, Partnership and HUF Account Opening</a></li>
                        <li className="mb-2"><a href="#" className="text-decoration-none text-primary">NRI Account Opening</a></li>
                        <li className="mb-2"><a href="#" className="text-decoration-none text-primary">Charges at Zerodha</a></li>
                        <li className="mb-2"><a href="#" className="text-decoration-none text-primary">Zerodha IDFC FIRST Bank 3-in-1 Account</a></li>
                        <li className="mb-2"><a href="#" className="text-decoration-none text-primary">Getting Started</a></li>
                    </ul>
                </div>

                {/* --- Column 2: Your Account --- */}
                <div className='col-md-4'>
                    <h4 className="mb-3">
                        <i className="fas fa-user me-2"></i> Your Zerodha Account
                    </h4>
                    
                    <ul className="list-unstyled">
                        <li className="mb-2"><a href="#" className="text-decoration-none text-primary">Login Credentials</a></li>
                        <li className="mb-2"><a href="#" className="text-decoration-none text-primary">Account Modification and Segment Addition</a></li>
                        <li className="mb-2"><a href="#" className="text-decoration-none text-primary">DP ID and bank details</a></li>
                        <li className="mb-2"><a href="#" className="text-decoration-none text-primary">Your Profile</a></li>
                        <li className="mb-2"><a href="#" className="text-decoration-none text-primary">Transfer and conversion of shares</a></li>
                    </ul>
                </div>

                {/* --- Column 3: Trading & Platforms --- */}
                <div className='col-md-4'>
                    <h4 className="mb-3">
                        <i className="fas fa-chart-line me-2"></i> Your Zerodha Account
                    </h4>
                    
                    <ul className="list-unstyled">
                        <li className="mb-2"><a href="#" className="text-decoration-none text-primary">Margin/leverage, Product and Order types</a></li>
                        <li className="mb-2"><a href="#" className="text-decoration-none text-primary">Kite Web and Mobile</a></li>
                        <li className="mb-2"><a href="#" className="text-decoration-none text-primary">Trading FAQs</a></li>
                        <li className="mb-2"><a href="#" className="text-decoration-none text-primary">Corporate Actions</a></li>
                        <li className="mb-2"><a href="#" className="text-decoration-none text-primary">Sentinel</a></li>
                        <li className="mb-2"><a href="#" className="text-decoration-none text-primary">Kite API</a></li>
                        <li className="mb-2"><a href="#" className="text-decoration-none text-primary">Pi and other platforms</a></li>
                        <li className="mb-2"><a href="#" className="text-decoration-none text-primary">Stockreports+</a></li>
                        <li className="mb-2"><a href="#" className="text-decoration-none text-primary">GTT</a></li>
                    </ul>
                </div>
            </div>

            {/* --- Link Columns: Row 2 (NEW) --- */}
            {/* Added margin-top (mt-5) for spacing between rows */}
            <div className='row mt-5'>
                
                {/* --- Column 4: Funds --- */}
                <div className='col-md-4'>
                    <h4 className="mb-3">
                        <i className="fas fa-wallet me-2"></i> Funds
                    </h4>
                    
                    <ul className="list-unstyled">
                        <li className="mb-2"><a href="#" className="text-decoration-none text-primary">Adding Funds</a></li>
                        <li className="mb-2"><a href="#" className="text-decoration-none text-primary">Fund Withdrawal</a></li>
                        <li className="mb-2"><a href="#" className="text-decoration-none text-primary">eMandates</a></li>
                        <li className="mb-2"><a href="#" className="text-decoration-none text-primary">Adding Bank Accounts</a></li>
                    </ul>
                </div>

                {/* --- Column 5: Console --- */}
                <div className='col-md-4'>
                    <h4 className="mb-3">
                        <i className="fas fa-tachometer-alt me-2"></i> Console
                    </h4>
                    
                    <ul className="list-unstyled">
                        <li className="mb-2"><a href="#" className="text-decoration-none text-primary">Reports</a></li>
                        <li className="mb-2"><a href="#" className="text-decoration-none text-primary">Ledger</a></li>
                        <li className="mb-2"><a href="#" className="text-decoration-none text-primary">Portfolio</a></li>
                        <li className="mb-2"><a href="#" className ="text-decoration-none text-primary">60 Day Challenge</a></li>
                    </ul>
                </div>

                {/* --- Column 6: Coin --- */}
                <div className='col-md-4'>
                    <h4 className="mb-3">
                        <i className="fas fa-coins me-2"></i> Coin
                    </h4>
                    
                    <ul className="list-unstyled">
                        <li className="mb-2"><a href="#" className="text-decoration-none text-primary">Understanding Mutual Funds</a></li>
                        <li className="mb-2"><a href="#" className="text-decoration-none text-primary">About Coin</a></li>
                        <li className="mb-2"><a href="#" className="text-decoration-none text-primary">Buying and Selling through Coin</a></li>
                        <li className="mb-2"><a href="#" className="text-decoration-none text-primary">Starting an SIP</a></li>
                    </ul>
                </div>
            </div>

        </div>
     );
}

export default CreateTickets;