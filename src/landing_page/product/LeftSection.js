import React from 'react';
import { useNavigate } from 'react-router-dom';

function LeftSection({ 
    imageURL,
    productName,
    productDescription,
    linkUrl 
}) {
    const navigate = useNavigate();

    const handleSectionClick = () => {
        if (linkUrl) {
            navigate(linkUrl);
        }
    };
    

    const handleLinkClick = (e) => {
        e.stopPropagation(); 
    };

    return ( 
        <div 
            className='container' 
            onClick={handleSectionClick} 
            style={{ cursor: linkUrl ? 'pointer' : 'default' }}
        >
            <div className='row align-items-center'>
                <div className='col-md-6 p-5'>
                    <img 
                        src={imageURL} 
                        alt={productName} 
                        style={{ width: '100%' }} 
                    />
                </div>

                <div className='col-md-6 p-5'>
                    <h1>{productName}</h1>
                    <p>{productDescription}</p>
                    
                    <a href="" style={{ textDecoration: "none" }} className="me-3" onClick={handleLinkClick}>Try Demo</a>
                    <a href="" style={{ textDecoration: "none" }} onClick={handleLinkClick}>Learn More</a>
                    
                    <div className="mt-3"> 
                        <a href="#" className="me-2" onClick={handleLinkClick}>
                            <img src="/media/images/googlePlayBadge.svg" alt="Get it on Google Play" />
                        </a>
                        <a href="#" onClick={handleLinkClick}>
                            <img src="/media/images/appStoreBadge.svg" alt="Download on the App Store" />
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default LeftSection;