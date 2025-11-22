import React from 'react';


import logo1 from '../../../assets/brands/amazon.png'
import logo2 from '../../../assets/brands/amazon_vector.png'
import logo3 from '../../../assets/brands/casio.png'
import logo4 from '../../../assets/brands/moonstar.png'
import logo5 from '../../../assets/brands/randstad.png'
import logo6 from '../../../assets/brands/start-people 1.png'
import logo7 from '../../../assets/brands/start.png'

const ClientSlider = () => {
    return (
        <div>
            <p className='mt-[100px] text-center text-2xl	font-extrabold'>We've helped thousands of sales teams</p>
           
        
            <div className='flex gap-[90px] mx-auto mb-[50px] mt-[42px] '>
                <img className='w-[122px] h-[23px]' src={logo1} alt="" />
                <img className='w-[122px] h-[23px]' src={logo2} alt="" />
                <img className='w-[122px] h-[23px]' src={logo3} alt="" />
                <img className='w-[122px] h-[23px]' src={logo4} alt="" />
                <img className='w-[122px] h-[23px]' src={logo5} alt="" />
                <img className='w-[122px] h-[23px]' src={logo6} alt="" />
                <img className='w-[122px] h-[23px]' src={logo7} alt="" />
            </div>
      <div className="divider "></div>

             
          
        </div>
        
    );
};

export default ClientSlider;