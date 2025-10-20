import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../Component/Navber';

const MAinLayout = () => {
    return (
        <div>
            <Navbar></Navbar>
            <Outlet></Outlet>
        </div>
    );
};

export default MAinLayout;

