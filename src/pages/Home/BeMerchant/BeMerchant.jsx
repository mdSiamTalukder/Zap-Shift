import React from 'react';
import location from '../../../assets/location-merchant.png'
import img from '../../../assets/be-a-merchant-bg.png'

const BeMerchant = () => {
    return (
        <div>
            <div data-aos="zoom-in-up" className=" bg-no-repeat  bg-[#03373D] p-20 rounded-4xl"
                style={{ backgroundImage: `url(${img})` }}
            >
                <div className="hero-content flex-col lg:flex-row-reverse">
                    <img
                        src={location}
                        className="max-w-sm rounded-lg shadow-2xl"
                    />
                    <div>
                        <h1 className="text-4xl text-[#FFFFFF] font-extrabold">Merchant and Customer Satisfaction is Our First Priority</h1>
                        <p className="py-6 text-base text-[#DADADA]">
                            We offer the lowest delivery charge with the highest value along with 100% safety of your product. Pathao courier delivers your parcels in every corner of Bangladesh right on time.
                        </p>
                        <div className='flex gap-6 '>
                            <button className="btn btn-primary text-black rounded-2xl ">Become a Merchant</button>

                            <button className="btn  btn-neutral btn-outline  rounded-2xl text-[#CAEB66]  bg-[#03373D] ">Earn with Profast Courier</button>
                        </div>
                    </div>
                </div>

            </div>
            <div className="divider my-10"></div>
        </div>

    )

};

export default BeMerchant;