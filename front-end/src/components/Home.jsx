import React from 'react'

const Home = () => {
  return (
    <div className='w-full px-5 min-h-[calc(100vh-60px)]'>
        <div className='w-full grid grid-cols-5 gap-3'>
            <div>
                <label htmlFor=''>Book Name:</label>
                <input type='text' placeholder='Book Name' className='w-full flex flex-col gap-2 rounded-sm outline-1 outline-gray-500 h-8 border-2 px-2 text-gray-800 border-gray-300'/>
            </div>
            <div>
                <label htmlFor=''>Book Title:</label>
                <input type='text' placeholder='Book Name' className='w-full flex flex-col gap-2 rounded-sm outline-1 outline-gray-500 h-8 border-2 px-2 text-gray-800 border-gray-300'/>
            </div>
            <div>
                <label htmlFor=''>Author Name:</label>
                <input type='text' placeholder='Book Name' className='w-full flex flex-col gap-2 rounded-sm outline-1 outline-gray-500 h-8 border-2 px-2 text-gray-800 border-gray-300'/>
            </div>
            <div>
                <label htmlFor=''>Book Prize:</label>
                <input type='text' placeholder='Book Name' className='w-full flex flex-col gap-2 rounded-sm outline-1 outline-gray-500 h-8 border-2 px-2 text-gray-800 border-gray-300'/>
            </div>
            <div>
                <label htmlFor=''>Date of Publish:</label>
                <input type='date' placeholder='Book Name' className='w-full flex flex-col gap-2 rounded-sm outline-1 outline-gray-500 h-8 border-2 px-2 text-gray-800 border-gray-300'/>
            </div>
        </div>
        <div className='w-full mt-10'>
            <div className='w-full'>
                <table className='w-full bg-white divide-y divide-gray-200'>
                    <thead className='bg-gray-50'>
                        <tr>
                            <th className='tracking-wider px-6 py-3 text-left text-x5 font-medium text-gray-500 uppercase'>Book Title</th>
                            <th className='tracking-wider px-6 py-3 text-left text-x5 font-medium text-gray-500 uppercase'>Author Name</th>
                            <th className='tracking-wider px-6 py-3 text-left text-x5 font-medium text-gray-500 uppercase'>Book Name</th>
                            <th className='tracking-wider px-6 py-3 text-left text-x5 font-medium text-gray-500 uppercase'>Book Prize</th>
                            <th className='tracking-wider px-6 py-3 text-left text-x5 font-medium text-gray-500 uppercase'>Date of publish</th>
                            <th className='tracking-wider px-6 py-3 text-left text-x5 font-medium text-gray-500 uppercase'>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className='hover:bg-gray-200'>
                            <td className='px-6 py-3 whitespace-nowrap'>Name</td>
                            <td className='px-6 py-3 whitespace-nowrap'>Name</td>
                            <td className='px-6 py-3 whitespace-nowrap'>Name</td>
                            <td className='px-6 py-3 whitespace-nowrap'>Name</td>
                            <td className='px-6 py-3 whitespace-nowrap'>Name</td>
                            <td className='px-6 py-3 whitespace-nowrap'>Name</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
  )
}

export default Home