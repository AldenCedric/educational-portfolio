import { Navbar } from '@/components/navbar'
import { EducationSection } from '@/components/sections/education-section'

export default function HighSchoolPage() {
  const achievements = [
    {
      title: 'Dean\'s List Scholar',
      description: 'Made the Dean\'s List multiple times for maintaining excellent academic standing with a GPA above 3.8.',
    },
    {
      title: 'Advanced Courses',
      description: 'Challenged myself with Advanced Placement (AP) courses in Sciences, Mathematics, and English Literature.',
    },
    {
      title: 'Debate Team Champion',
      description: 'Led the debate team to regional competitions and won multiple awards for argumentation and public speaking.',
    },
    {
      title: 'Science Olympiad',
      description: 'Participated in Science Olympiad competitions, representing the school in various scientific disciplines and placing in top rankings.',
    },
    {
      title: 'Volunteer Leadership',
      description: 'Led community service initiatives, organizing over 100 volunteer hours in local charitable organizations.',
    },
    {
      title: 'Diverse Involvements',
      description: 'Balanced academics with participation in sports, arts, clubs, and cultural organizations throughout high school years.',
    },
  ]

  return (
    <>
      <Navbar />
      <main>
        <EducationSection
          schoolName="High School"
          period="Grades 9-12 (Age 14-18)"
          description="High school marked a critical turning point in my academic and personal development. I developed specialized interests, pursued leadership opportunities, and prepared for higher education while maintaining a balanced approach to academics, extracurriculars, and personal growth."
          achievements={achievements}
        />
      </main>
    </>
  )
}
