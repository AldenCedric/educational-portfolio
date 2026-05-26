import Image from 'next/image'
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
        <div className="py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto mb-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="rounded-lg overflow-hidden shadow-lg">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/seniorhighschool-fgeCbxL9hEonAGXAIwelb9k9CiJhnn.jpg"
                  alt="Senior high school class photo"
                  width={600}
                  height={800}
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="rounded-lg overflow-hidden shadow-lg">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/seniorhighschool2-9yAmvv2mxuBUETib0ZmsDpScWrVnOv.jpg"
                  alt="Senior high school batch photo"
                  width={600}
                  height={800}
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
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
