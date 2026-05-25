import { Navbar } from '@/components/navbar'
import { EducationSection } from '@/components/sections/education-section'

export default function SeniorHighPage() {
  const achievements = [
    {
      title: 'Specialized Education Track',
      description: 'Completed a specialized senior high curriculum focusing on science and mathematics with emphasis on college-preparatory rigor.',
    },
    {
      title: 'Research Project Excellence',
      description: 'Conducted an independent research project in STEM fields, presenting findings at regional academic conferences.',
    },
    {
      title: 'Academic Honors',
      description: 'Graduated with honors, maintaining a high GPA while completing advanced coursework and independent study projects.',
    },
    {
      title: 'Leadership Positions',
      description: 'Served in student council and academic club leadership roles, organizing seminars and educational events for peers.',
    },
    {
      title: 'Scholarship Awards',
      description: 'Received multiple academic scholarships recognizing excellence in academics and extracurricular involvement.',
    },
    {
      title: 'College Preparation',
      description: 'Successfully navigated the college application process and prepared for higher education with strong academic preparation.',
    },
  ]

  return (
    <>
      <Navbar />
      <main>
        <EducationSection
          schoolName="Senior High School"
          period="Grades 11-12 (Age 16-18)"
          description="Senior high school represented the culmination of my pre-college education. This period involved specialized academic tracks, rigorous coursework, research opportunities, and strategic preparation for university admission. It was a time of maturation and academic excellence."
          achievements={achievements}
        />
      </main>
    </>
  )
}
