import React from 'react';
import Hero from './Hero';
import LeftSection from './LeftSection';
import RightSection from './RightSection';
import Universe from './Universe';

import { Link } from 'react-router-dom';


function ProductPage() {

    const voiceUrl = process.env.REACT_APP_VOICEASSISTANT_URL;
    const loginUrl = "/login";

    return ( 
        <>
            <Hero />

            <LeftSection 
            imageURL="/media/images/kite.png" 
            productName="Kite" 
            productDescription="Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices."
            linkUrl = { loginUrl }
            />

            <RightSection
            imageURL="/media/images/console.png"
            productName="Console"
            productDescription="The central dashboard for your Stocksy account. Gain insights into your trades and investments with in-depth reports and visualisations."
            linkUrl = {voiceUrl}   
            />


            <Universe /> 
        </>
     );
}

export default ProductPage;