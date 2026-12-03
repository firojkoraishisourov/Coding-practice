import Link from "next/link";
const courses = [
    {id:1, code: 123, name: "AWT",teacher:"Mr. A", students: 30},
    {id:2, code: 456, name: "AWT",teacher:"Mr. B", students: 42},
    {id:3, code: 789, name: "AWT",teacher:"Mr. C", students: 34},

];

function CourseCard({
    code,
    name,
    teacher,
    students
}:
{
    code: number,
    name: string,
    teacher: string,
    students: number,
}) {
    return (
        <div>
            <hr>
            <h3>{name}</h3>
            <p>Code:{code}</p>
            <p>Teacher: {teacher}</p>
            <p>Students: {students}</p>
            {students > 40 && <p style={{color: "red"}}>This course is Popular</p>}
            </hr>
        </div>
    );
}

export default function CoursePage(){
    const totalStudents = courses.reduce((total,course) => total + course.students, 0);
    return(
        <main>
            <h1>Courses</h1>
            <p>Total students: {totalStudents}</p>
            {
                courses.map((course) => (
                    <CourseCard
                        key = {course.id}
                        code={course.code}
                        name={course.name}

                    />
                ))
            }
        </main>
    )
}