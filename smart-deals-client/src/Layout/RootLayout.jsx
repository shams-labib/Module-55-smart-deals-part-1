import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../Components/Navbar/Navbar';

const RootLayout = () => {
    return (
        <div>
            <Navbar></Navbar>
            <div className='flex flex-col items-center justify-center  min-h-screen'>
                <Outlet></Outlet>
            </div>
        </div>
    );
};

export default RootLayout;