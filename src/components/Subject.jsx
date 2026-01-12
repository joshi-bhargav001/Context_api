import React from 'react'
import StudentContext from '../contex/StudentContext'
import { useContext } from 'react'

function Subject() {
    const subject = useContext(StudentContext)
  return (
    <div className='bg-orange-400 p-4'>
        <h1>Student is : {subject} </h1>
    </div>
  )
}

export default Subject