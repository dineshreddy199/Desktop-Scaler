import React from 'react'

const WatchList = () => {
  return (
    <>
      <div className='flex justif-center flex-wrap m-4'>
        <div className='flex justify-center item-center h-[3rem] w-[9rem] bg-blue-400 rounded-xl text-white font-bold mx-4'>Action</div>
        <div className='flex justify-center item-center h-[3rem] w-[9rem] bg-gray-400 rounded-xl text-white font-bold '>Action</div>
      </div>

      <div className='flex justify-center m-4'>
        <input type='text' className='h-[3rem] w-[18rem] bg-gray-200'/>
      </div>

      <div className='overflow-hidden rounded-lg border border-gray-200 m-8'>
        <table className='w-full text-grey-500 text-center'>
          <thead className='border-b-2'>
            <tr>
              <th>Name</th>
              <th>Ratings</th>
              <th>Popularity</th>
              <th>Genre</th>
            </tr>
          </thead>
          <tbody>
            <tr className='border-b-2'>
              <td className='flex item-center px-6 py-4'>
                <img src='' alt='Altrnative Image' className='h-[6rem] w-[10rem]'/>
                <div className='mx-10'>The Matrix</div>
              </td>

              <td>8.5</td>
              <td>9</td>
              <td>Action</td>

              <td className='text-red-800'>Delete</td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  )
}

export default WatchList
