import React from 'react';

function Education() {
    return ( 
        <div className='container mt-5'>
            <div className='row'>
                <div className='col-6 mt-5'>
                    <img src="/media/images/education.svg" />
                </div>
                <div className='col-6 mt-5'>
                    <h2 className='fs-2'>
                        Free and Open Market Education
                    </h2>
                    <p className='mt-5'>Varsity, the largest online stock market education book in the world covering everything from the basics to the advanced trading</p>
                    <a href="" style={{textDecoration:"none"}}>Versity</a>

                    <p className='mt-5'>Trading Q&A, the most active trading and investment community in India for all your market related queries</p>
                    <a href="" style={{textDecoration:"none"}}>TradingQ&A</a>
                </div>
            </div>
            
        </div>
    );
}

export default Education;