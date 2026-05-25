import { Navbar } from '@/components/navbar'
import { EducationSection } from '@/components/sections/education-section'

export default function CollegePage() {
  const achievements = [
    {
      title: 'University Enrollment',
      description: 'Admitted to and enrolled at a prestigious university, beginning the pursuit of a Bachelor\'s degree in Computer Science.',
    },
    {
      title: 'Semester Honor Roll',
      description: 'Consistently placed on the Dean\'s List for academic excellence, maintaining a GPA above 3.7 throughout university.',
    },
    {
      title: 'Research Internship',
      description: 'Completed summer internship at a leading technology company, gaining practical experience in software development and systems design.',
    },
    {
      title: 'Capstone Project',
      description: 'Developed an innovative web application as capstone project, demonstrating mastery of full-stack development and software engineering principles.',
    },
    {
      title: 'Mentorship Activities',
      description: 'Mentored junior students and participated in peer tutoring programs, giving back to the academic community.',
    },
    {
      title: 'Graduation Achievement',
      description: 'Successfully completed Bachelor\'s degree with distinction, earning recognition as a top graduate in the class.',
    },
  ]

  return (
    <>
      <Navbar />
      <main>
        <EducationSection
          schoolName="University / College"
          period="Age 18-22"
          description="College represented my transition into higher education and professional development. During this critical phase, I deepened my expertise in specialized fields, conducted meaningful research, gained practical industry experience, and prepared for a successful career in technology and innovation."
          achievements={achievements}
        />
      </main>
    </>
  )
}
