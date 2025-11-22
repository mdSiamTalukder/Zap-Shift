import React from 'react';
import logo from '../../../assets/logo.png'
import { Link } from 'react-router';

const ProFast = () => {
    return (
        <Link to="/">
            <div className='flex'>
                <img src={logo} alt="" />
                <p className='mt-5 text-3xl	font-extrabold'>ProFast</p>
            </div>
        </Link>
    );
};

export default ProFast;