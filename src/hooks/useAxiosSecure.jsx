import axios from 'axios';
import React from 'react';


const axiosSecure = axios.create({
    baseURL: `https://apartment-server-five.vercel.app`
})
const useAxiosSecure = () => {
    return axiosSecure;
};

export default useAxiosSecure;