import React from 'react';

function RightSection({ 
    imageURL,
    productName,
    productDescription,
}) {
    return ( 
        <div className='container'>
            <div className='row align-items-center'>

                <div className='col-md-6 p-5'>
                    <h1>{productName}</h1>
                    <p>{productDescription}</p>
                    
                    <a href="#" style={{ textDecoration: "none" }} className="me-3">Try Demo</a>
                    <a href="#" style={{ textDecoration: "none" }}>Learn More</a>
                    
                    <div className="mt-3"> 
                        <a href="#" className="me-2">
                            <img src="/media/images/googlePlayBadge.svg" alt="Get it on Google Play" />
                        </a>
                        <a href="#">
                            <img src="/media/images/appStoreBadge.svg" alt="Download on the App Store" />
                        </a>
                    </div>
                </div>

                <div className='col-md-6'>
                    <img 
                        src={imageURL} 
                        alt={productName} 
                        style={{ width: '100%' }} 
                    />
                </div>
            </div>
        </div>
     );
}

export default RightSection;