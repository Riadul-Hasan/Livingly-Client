import React from 'react';
import { Outlet, ScrollRestoration } from 'react-router';

const RootLayout = () => {
    return (
        <div>
            <ScrollRestoration></ScrollRestoration>
            <Outlet></Outlet>
        </div>
    );
};

export default RootLayout;