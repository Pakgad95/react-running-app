import React, { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { Supabase } from '../lib/supabaseClient';
import Swal from 'sweetalert2';
import Footer from '../components/Footer';
import { MdCloudUpload } from "react-icons/md";
import running from '../assets/img/running.png';

export default function EditRunning() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [created_at, setCreated_at] = useState('');
  const [food_where, setFood_where] = useState('');
  const [food_pay, setFood_pay] = useState('');
  const [food_image_url, setFood_image_url] = useState('');

  const [newFile, setNewFile] = useState(null);
  const [preview, setPreview] = useState('');

 
  useEffect(() => {
    const loadData = async () => {
      const { data, error } = await Supabase
        .from('kinkun_tb')
        .select('*')
        .eq('id', id)
        .single();

      if (error) {
        Swal.fire('เกิดข้อผิดพลาด', error.message, 'error');
        return;
      }  const formattedDate = data.created_at
      ? data.created_at.split("T")[0]
      : "";

      setCreated_at(formattedDate);
      setFood_where(data.food_where);
      setFood_pay(data.food_pay);
      setFood_image_url(data.food_image_url);
      setPreview(data.food_image_url);
    };

    loadData();
  }, [id]);


  const handleSelectImageAndPreview = (e) => {
    const file = e.target.files[0];
    if (file) {
      setNewFile(file);
      const reader = new FileReader();
      reader.onload = (ev) => {
        setPreview(ev.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUpdateClick = async (e) => {
    e.preventDefault();

    if (created_at.trim() === '') {
      Swal.fire('คำเตือน', 'กรุณาใส่วันที่วิ่ง', 'warning');
      return;
    }
    if (food_pay.trim() === '') {
      Swal.fire('คำเตือน', 'กรุณาใส่ระยะทาง', 'warning');
      return;
    }
    if (food_where.trim() === '') {
      Swal.fire('คำเตือน', 'กรุณาใส่สถานที่วิ่ง', 'warning');
      return;
    }

    let updatedImageUrl = food_image_url;

    if (newFile) {
      const newFileName = Date.now() + '_' + newFile.name;

      const { error: uploadError } = await Supabase.storage
        .from('kinkun_bk')
        .upload(newFileName, newFile);

      if (uploadError) {
        Swal.fire('เกิดข้อผิดพลาด', 'อัปโหลดรูปไม่ได้', 'error');
        return;
      }

      const { data } = Supabase.storage
        .from('kinkun_bk')
        .getPublicUrl(newFileName);

      updatedImageUrl = data.publicUrl;
    }

    const { error } = await Supabase
      .from('kinkun_tb')
      .update({
        created_at: created_at,
        food_where: food_where,
        food_pay: food_pay,
        food_image_url: updatedImageUrl
      })
      .eq('id', id);

    if (error) {
      Swal.fire('เกิดข้อผิดพลาด', error.message, 'error');
      return;
    }

    Swal.fire('สำเร็จ', 'แก้ไขข้อมูลเรียบร้อย', 'success').then(() => {
      navigate('/All');
    });
  };

  return (
    <div>
      <div className='w-10/12 mx-auto border-gray-300 p-4 shadow-md'>
      <img src={running} alt="กินกัน" className='block mx-auto w-30 mt-5'/>
              <h1 className='text-2xl font-bold text-center text-black'>Running</h1>

        <h1 className='text-2xl font-bold text-center text-black mt-5'>
          แก้ไขข้อมูลการวิ่ง
        </h1>

        <form onSubmit={handleUpdateClick}>
          <div className='mt-10'>
            <label className='font-semibold'>วันที่วิ่ง</label>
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
              className="border border-gray-400 p-2 rounded w-full mt-1"
            />
          </div>

          <div className='mt-4'>
            <label className='font-semibold'>สถานที่วิ่ง</label>
            <input
              value={food_where}
              onChange={(e) => setFood_where(e.target.value)}
              className="border border-gray-400 p-2 rounded w-full mt-1"
            />
          </div>

          <div className='mt-10 flex flex-col justify-center items-center'>
            {preview && (
              <img src={preview} alt="preview" className='w-40 mb-3' />
            )}

            <input
              type="file"
              accept="image/*"
              id="selectImage"
              className="hidden"
              onChange={handleSelectImageAndPreview}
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
              บันทึกการแก้ไข
            </button>
          </div>
        </form>

        <Link
          to="/All"
          className='block mt-5 text-center text-red-600 hover:underline'
        >
          กลับไปหน้าการวิ่งของฉัน
        </Link>

      </div>

      <Footer />
    </div>
  );
}
