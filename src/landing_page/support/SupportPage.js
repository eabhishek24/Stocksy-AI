import React from 'react';
import Hero from './Hero';
import CreateTickets from './CreateTickets';

import NavBar from '../NavBar';
import Footer from '../Footer';


function SupportPage() {
    return ( 
        <>
           <NavBar />
           <Hero />
           <CreateTickets />
           <Footer />
        </>
     );
}

export default SupportPage;