import React from 'react';
import Banner from '../bannere/Banner';
import Services from './Service/Services';
import ClientSlider from './ClientLogosMarquee/ClientSlider';
import Benefits from './Benefits/Benefits';
import BeMerchant from './BeMerchant/BeMerchant';
import AskedSection from './AskedSection/AskedSection';

const Home = () => {
    return (
        <div>
            <Banner></Banner>
           <div className='p-[100px] rounded-2xl bg-[#03373D]'>
            <Services></Services>
           </div>
           <ClientSlider></ClientSlider>
           <Benefits></Benefits>
           <BeMerchant></BeMerchant>
         <AskedSection></AskedSection>
           
        </div>
    );
};

export default Home;