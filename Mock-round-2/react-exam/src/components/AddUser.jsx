import axios from 'axios';
import React, { useState } from 'react'
import { API} from './../api/api';
import { useNavigate } from 'react-router-dom';

const AddUser = () => {
    const [input, setInput] = useState({
        name:"", email:"", phone : "", image :""
    });

    const handleChange = (e) => {
        setInput({...input, [e.target.id] : e.target.value})
    }

    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault();
       

       if(input.name.trim().length < 3 || input.name.trim() === ""){
            alert("Name must be more than 3 characters");
            return;
       }
       if(input.email.trim() === "" ){
            alert("Enter Valid email");
            return;
       }
       if(input.phone.trim() === ""){
            alert("Enter valid phone number");
            return;
       }
       if(input.image.trim() === ""){
            alert("Enter online image link");
            return;
       }

       try {
            await axios.post(`${API}/data`, {...input, id:Date.now()});
            setInput({name:"", email:"", phone : "", image :""});
            navigate("/");

       } catch (error) {
            console.log(error.message)
       }
    }

    return (
        <div className='min-h-screen bg-slate-800 container-fluid d-flex justify-content-center align-items-center'>
            <div className="box">
                <h2 className='text-center text-white text-4xl mb-6'>Add Data</h2>
                <form className="max-w-sm mx-auto" onSubmit={handleSubmit} noValidate>
                    <div className="mb-5">
                        <label htmlFor="name" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Name : </label>
                        <input type="text" id="name" value={input.name} onChange={handleChange} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="John" required />
                    </div>
                    <div className="mb-5">
                        <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Email : </label>
                        <input type="email" id="email" value={input.email} onChange={handleChange} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="John@gmail.com" required />
                    </div>
                    <div className="mb-5">
                        <label htmlFor="phone" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Phone : </label>
                        <input type="number" id="phone" value={input.phone} onChange={handleChange} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="9562385612" required />
                    </div>
                    <div className="mb-5">
                        <label htmlFor="image" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Image URL : </label>
                        <input type="text" id="image" value={input.image} onChange={handleChange} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"  required />
                    </div>
                    
                    <button type="submit" className="btn btn-dark text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Add User</button>
                </form>
            </div>

        </div>
    )
}

export default AddUser