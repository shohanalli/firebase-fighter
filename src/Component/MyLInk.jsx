import React from 'react';
import { NavLink } from 'react-router';

const MyLInk = ({to, className, children}) => {
    return (
        <>
           <NavLink to={to} className={({isActive})=> isActive ? "text-purple-900 border-b border-purple-900" : `${className}`}>
            {children}
            </NavLink> 
        </>
    );
};

export default MyLInk;