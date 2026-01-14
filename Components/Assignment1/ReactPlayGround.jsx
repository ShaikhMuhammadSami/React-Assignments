import StudentsData from '../Assignment1/StudentsData'
import StudentCard from '../Assignment1/StudentCard'

const Assignment1 = () => {
  return (
    <div>
      <div className='flex flex-wrap justify-center items-center gap-5 pt-5 px-3'>
        {StudentsData.map((student, idx) => (
          <div key={idx} className='p-3 bg-[#f5f5f5] rounded-lg flex flex-col gap-2 hover:scale-105 transition-all duration-200'>
            <StudentCard studentInfo={student} />
          </div>
        ))}
      </div>
    </div>
  )
}

export default Assignment1