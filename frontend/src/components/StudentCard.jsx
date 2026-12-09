import React from 'react'

function StudentCard(props){

     return(
        // <div className='bg-orange-100 p-4 m-4'>
        //     <p>Total Students- 500</p>
        //     <p>Total percentage - 100%</p>
        //     <p>HELLO</p>
        // </div>

        <div className='flex-col bg-blue-100 w-100 h-100 rounded-xl border'>
            <p className='font-bold'>
                {props.name}
            </p>

            <p className='font-bold'>
                {props.email}
            </p>

            <p className='font-bold'>
                {props.age}
            </p>

            <p className='font-bold'>
                {props.course}
            </p>

        </div>


     )
}

export default StudentCard