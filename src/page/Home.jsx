import React from 'react'
import running from '../assets/img/running.png'
import { FaFacebook } from "react-icons/fa";
import { FaLine } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';

export default function Home() {


    return (
        <div className=' justify-center items-center w-10/12 mx-auto border-gray-300 p-4 shadow-md'>
            <img src={running} alt="กินกัน" className='block mx-auto w-30 mt-5'/>
           <h1 className='text-2xl font-bold text-center text-black'>Running</h1>
            <h1 className='text-2xl font-bold text-center  text-black mt-10'>Wellcome to My Run</h1>
            <h1 className='  text-center  text-black mt-6'>Your personal running record.</h1>
            <h1 className=' text-center  text-black mt-6'>You can create and update your running record.</h1>
            <Link to="/All"><button  className=' w-full bg-blue-700 p-3 rounded-3xl text-white mt-5 curser-pointer hover:bg-yellow-500'>
            เข้าสู่หน้าข้อมูลการวิ่งของฉัน
        </button></Link> 
        </div>
    )
}