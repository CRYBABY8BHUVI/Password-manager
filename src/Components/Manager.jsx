import React, { useEffect } from 'react'
import { useState } from 'react'
import { useRef } from 'react'
import visible from '../assets/visible.png'
import Invisibe from '../assets/not_visible.png'
import { v4 as uuidv4 } from 'uuid';
const Manager = () => {
  const [passwords, setPasswords] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    site: "",
    username: "",
    password: ""
  });
  useEffect(() => {
    const storedPasswords = localStorage.getItem("passwords");
    if (storedPasswords) {
      const parsedPasswords = JSON.parse(storedPasswords);
      const normalizedPasswords = parsedPasswords.map((item) => ({
        ...item,
        id: item.id || uuidv4()
      }));
      setPasswords(normalizedPasswords);
      localStorage.setItem("passwords", JSON.stringify(normalizedPasswords));
    }
  }, []);

  const SavePassword = () => {
    const trimmedForm = {
      site: form.site.trim(),
      username: form.username.trim(),
      password: form.password.trim()
    };

    if (!trimmedForm.site || !trimmedForm.username || !trimmedForm.password) {
      setError("All fields are mandatory.");
      return;
    }

    setPasswords(prev => {
      const updated = editingId
        ? prev.map(item => item.id === editingId ? { ...trimmedForm, id: editingId } : item)
        : [...prev, { ...trimmedForm, id: uuidv4() }];
      localStorage.setItem("passwords", JSON.stringify(updated));
      return updated;
    });

    setError("");
    setEditingId(null);
    setForm({
      site: "",
      username: "",
      password: ""
    });
  };
  const DeletePassword = (id) => {
    setPasswords(prev => {
      const updated = prev.filter(item => item.id !== id);
      localStorage.setItem("passwords", JSON.stringify(updated));
      return updated;
    });

    if (editingId === id) {
      setEditingId(null);
      setForm({
        site: "",
        username: "",
        password: ""
      });
    }
  };
  const ref = useRef();
  const [isVisible, setIsVisible] = useState(true);
  const ShowPassword = () => {
    setIsVisible(prev => !prev);
  }
  const HandleChange = (e) => {
    setError("");
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }
  const EditPassword = (id) => {
    const passwordToEdit = passwords.find(item => item.id === id);
    if (passwordToEdit) {
      setEditingId(id);
      setError("");
      setForm({
        site: passwordToEdit.site,
        username: passwordToEdit.username,
        password: passwordToEdit.password
      });
    }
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
              <span className='absolute right-1 top-1 cursor-pointer w-9' onClick={ShowPassword}><img ref={ref} src={isVisible ? visible : Invisibe} alt="Toggle visibility" /></span>
            </div>
          </div>
          {error && <p className='text-red-400 text-sm self-start'>{error}</p>}
          <button onClick={SavePassword} className='bg-purple-900 gap-2 p-1.5 rounded-full w-1/5 flex items-center border-blue-300 justify-center font-bold text-purple-400 hover:bg-purple-800 hover:border-2
           '>
            <lord-icon
              src="https://cdn.lordicon.com/wjyqkiew.json"
              trigger="morph"
              stroke="bold"
              state="morph-check">
            </lord-icon>
            {editingId ? "Update Password" : "Add Password"}</button>
        </div>
      </div>
      <div className="text-white flex flex-col p-2  items-center rounded-full w-full text-2xl mx-auto max-w-5xl font-mono">
        <h2 className=" font-bold ">Your Passwords</h2>
        {passwords.length === 0 && <p className='text-purple-400 text-center text-xl'>No passwords saved yet</p>}
        {passwords.length > 0 && <table className="table-auto w-full text-center whitespace-no-wrap rounded-xl overflow-hidden ">
          <thead>
            <tr>
              <th className='text-center bg-purple-900'>Site</th>
              <th className='text-center bg-purple-900'>Username</th>
              <th className='text-center bg-purple-900'>Password</th>
              <th className='text-center bg-purple-900'>Actions</th>
            </tr>
          </thead>
          <tbody className='bg-purple-400'>
            {passwords.map((item) => {
              return (
                <tr key={item.id}>
                  <td className='cursor-pointer'><a
                    href={item.site.startsWith("http") ? item.site : `https://${item.site}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-purple-800 hover:underline"
                  >
                    {item.site}
                  </a></td>
                  <td>{item.username}</td>
                  <div className="flex items-center justify-center gap-2">
                    <td className='relative'>{"*".repeat(item.password.length)}</td>
                    <button onClick={() => alert(`Password: ${item.password}`)} className='w-1/20 border-blue-300 cursor-pointer '>
                      <lord-icon
                        src="https://cdn.lordicon.com/dicvhxpz.json"
                        trigger="hover"
                        stroke="bold">
                      </lord-icon></button>
                  </div>
                  <td className='gap-3 '>
                    <button className='cursor-pointer mx-1' onClick={() => DeletePassword(item.id)}>

                      <lord-icon
                        src="https://cdn.lordicon.com/cfvmjnyy.json"
                        trigger="hover"
                         stroke="bold">
                      </lord-icon>
                    </button>
                    <button className='cursor-pointer mx-1' onClick={() => EditPassword(item.id)}>

                      <lord-icon
                        src="https://cdn.lordicon.com/fikcyfpp.json"
                        trigger="hover"
                         stroke="bold">
                      </lord-icon>
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>}
      </div>

    </>
  )
}

export default Manager
