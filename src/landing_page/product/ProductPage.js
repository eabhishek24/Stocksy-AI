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
            productName="Voice-Assistant"
            productDescription="Stocksy AI’s built-in voice assistant helps you track investments, analyze markets, and access insights — all through natural voice interaction."
            linkUrl = {voiceUrl}   
            />


            <Universe /> 
        </>
     );
}

export default ProductPage;