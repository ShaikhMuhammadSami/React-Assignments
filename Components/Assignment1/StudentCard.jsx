import React from 'react'

const StudentCard = ({ studentInfo }) => {
  return (
    <div>
        <div className='text-[12px] md:text-[16px]'>StudentsName : {studentInfo.name}</div>
        <div className='text-[12px] md:text-[16px]'>StudentsRollNo : {studentInfo.rollNumber}</div>
        <div className='text-[12px] md:text-[16px]'>StudentsBatch : {studentInfo.batch}</div>
        <div className='text-[12px] md:text-[16px]'>StudentsFavLang : {studentInfo.favoriteLanguage}</div>
    </div>
  )
}

export default StudentCard