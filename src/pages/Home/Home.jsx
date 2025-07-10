import React from 'react';
import HeroSection from '../../components/HeroSection';
import AboutBuilding from '../../components/AboutBuilding';
import CouponSection from '../../components/CouponSection';
import LocationSection from '../../components/LocationSection';

const Home = () => {
    return (
        <div>
            <HeroSection></HeroSection>
            <AboutBuilding></AboutBuilding>
            <CouponSection></CouponSection>
            <LocationSection></LocationSection>
        </div>
    );
};

export default Home;