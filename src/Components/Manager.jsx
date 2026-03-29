import React, { useEffect } from 'react'
import { useState } from 'react'
import { useRef } from 'react'
import visible from '../assets/visible.png'
import Invisibe from '../assets/not_visible.png'
const Manager = () => {
  const [passwords, setPasswords] = useState([]);
  const [form, setForm] = useState({
    site: "",
    username: "",
    password: ""
  });
  useEffect(() => {
    let passwords = localStorage.getItem("passwords");
    if (passwords) {
      setPasswords(JSON.parse(passwords));
    }
  }, [])

  const SavePassword = () => {
    setPasswords([...passwords, form]);
    localStorage.setItem("passwords", JSON.stringify([...passwords, form]));
    console.log([...passwords, form]);
  }
  const ref = useRef();
  const [isVisible, setIsVisible] = useState(true);
  const ShowPassword = () => {
    setIsVisible(prev => !prev);
  }
  const HandleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }


  return (
    <>
      <div className="absolute inset-0 -z-10 h-full w-full items-center px-5 py-24 [background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#63e_100%)]"></div>
      <div className="container mx-auto  max-w-4xl rounded-3xl font-mono">
        <h1 className='text-4xl  font-bold text-center'>
          <span className='text-purple-500'>&lt;</span>
          <span className='text-white'>Pass</span>
          <span className='text-purple-500'>Go&gt;</span>
        </h1>
        <p className='text-purple-400 text-center text-xl'>Your own password manager</p>
        <div className="text-white flex flex-col p-4 gap-4 items-center">
          <input value={form.site} onChange={HandleChange} placeholder='Enter website URL' className="rounded-full border border-purple-300 w-full p-4 py-1 text-purple-500" type="text" name="site" id="" />
          <div className="flex w-full gap-7">
            <input value={form.username} onChange={HandleChange} placeholder='Enter the username' className="rounded-full border border-purple-300 w-full p-4 py-1 text-purple-500" type="text" name="username" id="" />
            <div className="relative w-full gap-7">
              <input value={form.password} onChange={HandleChange} placeholder='Enter the password' className="rounded-full border border-purple-300 w-full p-4 py-1 text-purple-500" type={isVisible ? "text" : "password"} name="password" id="" />
              <span className='absolute right-3 top-1 cursor-pointer' onClick={ShowPassword}><img ref={ref} src={isVisible ? visible : Invisibe} alt="Toggle visibility" /></span>
            </div>
          </div>
          <button onClick={SavePassword} className='bg-purple-900 gap-2 p-1.5 rounded-full w-1/5 flex items-center border-blue-300 justify-center font-bold text-purple-400 hover:bg-purple-800 hover:border-2
           '>
            <lord-icon
              src="https://cdn.lordicon.com/wjyqkiew.json"
              trigger="morph"
              stroke="bold"
              state="morph-check">
            </lord-icon>
            Add Password</button>
        </div>
      </div>
      <div className="text-white flex flex-col p-2  items-center rounded-full w-full text-2xl mx-auto max-w-6xl font-mono">
        <h2 className=" font-bold ">Your Passwords</h2>
        {passwords.length === 0 && <p className='text-purple-400 text-center text-xl'>No passwords saved yet</p>}
        {passwords.length > 0 && <table className="table-auto w-full text-center whitespace-no-wrap rounded-xl overflow-hidden ">
          <thead>
            <tr>
              <th className='text-center bg-purple-900'>Song</th>
              <th className='text-center bg-purple-900'>Artist</th>
              <th className='text-center bg-purple-900'>Year</th>
            </tr>
          </thead>
          <tbody className='bg-purple-400'>
            <tr>
              <td>The Sliding Mr. Bones (Next Stop, Pottersville)</td>
              <td>Malcolm Lockyer</td>
              <td>1961</td>
            </tr>
            <tr>
              <td>Witchy Woman</td>
              <td>The Eagles</td>
              <td>1972</td>
            </tr>
            <tr>
              <td>Shining Star</td>
              <td>Earth, Wind, and Fire</td>
              <td>1975</td>
            </tr>
          </tbody>
        </table>}
      </div>

    </>
  )
}

export default Manager
