import React from 'react';

function Universe() {
    return ( 
        <div className='container mt-5 mb-5'> 
            <div className='row'>
                <div className='col-12 text-center mb-4'> 
                    <h1>The Zerodha Universe</h1>
                    <p>Extend your trading and investment experience even further with our partner platforms</p>
                </div>
            </div>

            <div className='row text-center'>
                <div className='col-md-4 mb-4'>
                    <img src="/media/images/smallcaseLogo.png" alt="Smallcase" style={{width:"50%"}} />
                    <p className='text-muted'>Thematic Investment platform</p>
                </div>

                <div className='col-md-4 mb-4'>
                    <img src="/media/images/streakLogo.png" alt="Streak" style={{width:"50%"}} />
                    <p className='text-muted'>Algo & strategy platform</p>
                </div>

                <div className='col-md-4 mb-4'>
                    <img src="/media/images/sensibullLogo.svg" alt="Sensibull" style={{width:"50%"}} />
                    <p className='text-muted'>Options Trading Platform</p>
                </div>
            </div>

            <div className='row text-center'>
                <div className='col-md-4 mb-4'>
                    <img src="/media/images/zerodhaFundhouse.png" alt="Zerodha Fundhouse" style={{width:"50%"}} />
                    <p className='text-muted'>Asset Management</p>
                </div>

                <div className='col-md-4 mb-4'>
                    <img src="/media/images/goldenpiLogo.png" alt="Goldenpi" style={{width:"50%"}} />
                    <p className='text-muted'>Bonds Trading Platform</p>
                </div>

                <div className='col-md-4 mb-4'>
                    <img src="/media/images/dittoLogo.png" alt="Ditto" style={{width:"50%"}} />
                    <p className='text-muted'>Insurance</p>
                </div>
            </div>
            
            <div className='row text-center'>
                <button className="p-2 btn btn-primary fs-5" style={{width:"20%",margin:"0 auto"}}>SignUp Now</button>
            </div>

        </div>
     );
}

export default Universe;