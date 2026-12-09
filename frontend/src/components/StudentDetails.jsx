import React from 'react'

const StudentDetails = (props) => {
  return (
    <div className='bg-red-100'>
        <p className='mb-4'>{props.name}</p>
        <p className='mb-4'>{props.email}</p>
        <p className='mb-4'>{props.age}</p>
        <p className='mb-4'>{props.course}</p>
    </div>
  )
}

export default StudentDetails