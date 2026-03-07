import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { API } from '../api/api';
import { Link } from 'react-router-dom';

const UserList = () => {
    const fetchData = async () => {
                const { data } = await axios.get(`${API}/data`)
                setData(data)
            }
    const [data, setData] = useState([]);
    useEffect(() => {
        try {
            
            fetchData();
        } catch (error) {
            console.log(error.message)
        }
    }, [])

    const handleDelete = async  (id) => {
        try {
            await axios.delete(`${API}/data/${id}`);
            fetchData();
        } catch (error) {
            console.log(error.message)
        }
    }
    return (
        <div className='min-h-screen bg-slate-800'>
            <div className='container mx-auto pt-40'>
                <div className='flex justify-content-end mb-5'>
                    <Link to={"/add"} className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Add User</Link>
                </div>
                <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
                <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                        <tr>
                            <th scope="col" className="px-6 py-3">
                                SR NO.
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Image
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Name
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Email
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Phone
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Actions
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            data.map((data,idx) => {
                                return <tr key={data.id} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600">
                            <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                                {idx+1}
                            </th>
                            <td className="px-6 py-4">
                                <img src={data.image} alt={data.name} className='w-[70px] h-[70px]'/>
                            </td>
                            <td className="px-6 py-4">
                                {data.name}
                            </td>
                            <td className="px-6 py-4">
                                {data.email}
                            </td>
                            <td className="px-6 py-4">
                                {data.phone}
                            </td>
                            <td className="px-6 py-4 flex items-center gap-3">
                                <Link to={`/edit/${data.id}`}  className="font-medium text-blue-600 dark:text-blue-500 hover:underline">Edit</Link>
                                <button onClick={() => handleDelete(data.id)}  className="font-medium text-red-600 dark:text-red-500 hover:underline">Delete</button>
                            </td>
                        </tr>
                            })
                          }
                    </tbody>
                </table>
            </div>
            </div>
        </div>
    )
}

export default UserList