import React from 'react';
import { Outlet } from 'react-router';
import authImage from '../assets/authImage.png'
import ProFast from '../pages/Shared/ProFast/ProFast';

const AuthLayout = () => {
    return (
        <div className="p-12 bg-base-200 mt-20 ">
           <div>
             <ProFast></ProFast>
           </div>
            <div className="hero-content flex-col lg:flex-row-reverse">
               <div className='flex-1'>
                 <img
                    src={authImage}
                    className="max-w-sm rounded-lg shadow-2xl"
                />
               </div>
                <div className='flex-1'>
                    <Outlet></Outlet>
                </div>
            </div>
        </div>
    );
};

export default AuthLayout;