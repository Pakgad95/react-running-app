import React, { useState } from 'react';
import running from '../assets/img/running.png';
import Footer from '../components/Footer';
import { Link, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import { Supabase } from '../lib/supabaseClient';
import { MdCloudUpload } from "react-icons/md";

export default function AddRunning() {
  const navigate = useNavigate();
  const [created_at, setCreated_at] = useState('');
  const [food_where, setFood_where] = useState('');
  const [food_pay, setFood_pay] = useState('');
  const [foodFile, setFoodFile] = useState(null);
  const [foodImageUrl, setFoodImageUrl] = useState('');

  const showWarningAlert = (message) => {
    Swal.fire({
      icon: 'warning',
      title: 'คำเตือน',
      text: message,
      confirmButtonColor: '#3085d6',
      confirmButtonText: 'ตกลง'
    });
  };

  const showSuccessAlert = (message) => {
    Swal.fire({
      icon: 'success',
      title: 'สำเร็จ',
      text: message,
      confirmButtonColor: '#3085d6',
      confirmButtonText: 'ตกลง'
    }).then(() => {
      navigate('/All');
    });
  };

  const handleSelectImageAndPreview = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFoodFile(file);
      const reader = new FileReader();
      reader.onload = (event) => {
        setFoodImageUrl(event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveClick = async (e) => {
    e.preventDefault();

    if (created_at.trim().length === 0) {
      showWarningAlert('กรุณากรอกข้อมูล วันที่วิ่ง'); 
      return;
    } else if (food_where.trim().length === 0) {
      showWarningAlert('กรุณากรอกข้อมูล สถานที่วิ่ง'); 
      return;
    } else if (food_pay === undefined || food_pay.trim() === '') {
      showWarningAlert('กรุณากรอกข้อมูล ระยะทาง'); 
      return;
    }

    let food_image_url = '';

    if (foodFile) {
      const newFileName = Date.now() + '_' + foodFile.name;
      
      const { error: uploadError } = await Supabase.storage
        .from('kinkun_bk')
        .upload(newFileName, foodFile);
      
      if (uploadError) {
        showWarningAlert('เกิดข้อผิดพลาดในการอัปโหลดรูปภาพ');
        console.error(uploadError);
        return;
      }

      const { data } = Supabase.storage
        .from('kinkun_bk')
        .getPublicUrl(newFileName);
      
      food_image_url = data.publicUrl;
    }

    // บันทึกลงตาราง kinkun_tb
    const { error } = await Supabase.from('kinkun_tb').insert({
      created_at: created_at,
      food_where: food_where,
      food_pay: food_pay,
      food_image_url: food_image_url
    });

    if (error) {
      showWarningAlert('เกิดข้อผิดพลาดในการบันทึกข้อมูล: ' + error.message);
      console.error(error);
      return;
    }

    showSuccessAlert('บันทึกข้อมูลสำเร็จ');
  };

  return (
    <div> 
      <div className='w-10/12 mx-auto border-gray-300 p-4 shadow-md'>
        <img src={running} alt="กินกัน" className='block mx-auto w-30 mt-5'/>
        <h1 className='text-2xl font-bold text-center text-black'>Running</h1>
        <h1 className='mt-5 text-2xl font-bold text-center text-amber-700'>เพิ่มข้อมูลการวิ่งของฉัน</h1>
         
        <form onSubmit={handleSaveClick}>
          <div className='mt-10'>
            <label className='font-semibold'>ป้อนวันที่วิ่ง</label>
            <input 
              type="date"
              value={created_at}
              onChange={(e) => setCreated_at(e.target.value)} 
              className="border border-gray-400 p-2 rounded w-full mt-1"
            />
          </div>

          <div className='mt-4'>
            <label className='font-semibold'>ระยะทาง (กิโลเมตร)</label>
            <input 
              value={food_pay} 
              onChange={(e) => setFood_pay(e.target.value)} 
              placeholder='เช่น 5 , 15' 
              type='text' 
              className='border border-gray-400 w-full p-2 mt-1 rounded'
            />
          </div>

          <div className='mt-4'>
            <label className='font-semibold'>สถานที่วิ่ง</label>
            <input 
              value={food_where} 
              onChange={(e) => setFood_where(e.target.value)} 
              placeholder='เช่น ชายหาดพัทยา, สวนสาธารณะ' 
              type='text' 
              className='border border-gray-400 w-full p-2 mt-1 rounded'
            />
          </div>

          

          <div className='mt-10 flex flex-col justify-center items-center'>
            {foodImageUrl && 
              <img src={foodImageUrl} alt="preview" className='w-40 mb-3'/>
            }

            <input 
              onChange={handleSelectImageAndPreview} 
              type='file' 
              accept='image/*'
              className="hidden" 
              id="selectImage"
            />

            <label 
              htmlFor="selectImage" 
              className='bg-green-700 hover:bg-blue-700 cursor-pointer text-white rounded text-center 
                        flex items-center gap-2 justify-center py-2 px-4 transition'
            >
              <MdCloudUpload className='text-xl' />
              SELECT FILE UPLOAD
            </label>
          </div>

          <div className='mt-8'>
            <button 
              type="submit" 
              className='w-full bg-blue-500 p-3 rounded-md text-white cursor-pointer hover:bg-blue-700 transition font-semibold'
            >
              บันทึกการวิ่ง
            </button>
          </div>
        </form>

        <div>
          <Link to="/All" className='block mt-5 text-center text-blue-700 hover:underline'>
            กลับไปหน้าข้อมูลการวิ่ง
          </Link>
        </div>
      </div>
      <Footer />
    </div>
  );
}