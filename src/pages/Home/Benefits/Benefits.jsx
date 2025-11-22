import React from 'react';
import tracking from '../../../assets/banner/tracking.png'
import delivery from '../../../assets/banner/delivery.png'

import BenefitCard from './BenefitCard';



const benefits = [
    {
        id: 1,
        title:"Live Parcel Tracking",
        description: "Stay updated in real-time with our live parcel tracking feature. From pick-up to delivery, monitor your shipment's journey and get instant status updates for complete peace of mind.",
        image: tracking

    }, 
    {
       id: 2,
        title:"Live Parcel Tracking",
        description: "Stay updated in real-time with our live parcel tracking feature. From pick-up to delivery, monitor your shipment's journey and get instant status updates for complete peace of mind.",
        image: delivery
  
    },
    {
         id: 3,
        title:"Live Parcel Tracking",
        description: "Stay updated in real-time with our live parcel tracking feature. From pick-up to delivery, monitor your shipment's journey and get instant status updates for complete peace of mind.",
        image:delivery

    }
]

const Benefits = () => {
    return (
       
        <div>
            {benefits?.map((benefits, index) =>(
                <BenefitCard key={index} benefits={benefits}></BenefitCard>
            ))}
        </div>
        
        
    );

    
};

export default Benefits;