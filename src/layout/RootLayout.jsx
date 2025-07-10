import React from 'react';
import { Outlet, ScrollRestoration } from 'react-router';
import Navbar from '../navbar/Navbar';

const RootLayout = () => {
    return (
        <div>
            <ScrollRestoration></ScrollRestoration>
            <Navbar></Navbar>
            <Outlet></Outlet>
        </div>
    );
};

export default RootLayout;