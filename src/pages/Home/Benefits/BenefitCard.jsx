import React from 'react';


function BenefitCard({ benefits }) {
    const { image, title, description } = benefits
    console.log(benefits)
    return (
        <div className='flex shadow-2xl w-[1180] gap-7 h-[264px] mt-[54px] mb-[54px]  rounded-2xl'>
          
             <div className='w-[200px] h-[200px]'>
                <img className='' src={image} alt="" />
            </div>
              <div className="divider divider-horizontal divider-start"></div>

            <div className=' py-[80px]'>
                <h2 className='text-2xl font-extrabold'>{title}</h2>
                <h4 className='text-base font-medium text-[#606060]'>{description}</h4>
            </div>
           </div>
        
    )
}


export default BenefitCard;