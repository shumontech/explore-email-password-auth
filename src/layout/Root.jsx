import React from 'react';
import { Outlet } from 'react-router';
import Header from '../components/home/Header';

const Root = () => {
    return (
        <div>
           {/* <h1>bsnglsdedh </h1> */}
           <Header></Header>
              <Outlet/>
        </div>
    );
};

export default Root;