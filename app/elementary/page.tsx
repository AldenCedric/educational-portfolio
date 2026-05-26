import Image from 'next/image'
import { Navbar } from '@/components/navbar'
import { EducationSection } from '@/components/sections/education-section'

export default function ElementaryPage() {
  const achievements = [
    {
      title: 'Academic Excellence',
      description: 'Consistently earned high marks in core subjects including Mathematics, Language Arts, Science, and Social Studies throughout all grades.',
    },
    {
      title: 'Reading Proficiency',
      description: 'Advanced from beginner to fluent reader, completing the entire elementary reading program and developing a passion for books.',
    },
    {
      title: 'Math Mastery',
      description: 'Built strong mathematical foundations including multiplication, division, fractions, and basic algebra concepts.',
    },
    {
      title: 'Science Explorer',
      description: 'Participated in hands-on science experiments, developing critical thinking skills and curiosity about the natural world.',
    },
    {
      title: 'School Activities',
      description: 'Joined various clubs and activities including student government, sports teams, and academic competitions.',
    },
    {
      title: 'Leadership Recognition',
      description: 'Received recognition for displaying responsibility, kindness, and leadership among peers during elementary years.',
    },
  ]

  return (
    <>
      <Navbar />
      <main>
        <div className="py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto mb-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-lg overflow-hidden shadow-lg">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/elementary-ljkMv0wqGOuXIyQU0aDSXbLqhW7adM.jpg"
                  alt="Elementary school portrait"
                  width={600}
                  height={800}
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="rounded-lg overflow-hidden shadow-lg">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/elementary3-QXn9Stezcc6a0mgHXTj9ALL86H623S.jpg"
                  alt="Elementary school formal event"
                  width={600}
                  height={800}
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
            <div className="rounded-lg overflow-hidden shadow-lg mt-6">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/elementary2-EeAFQgyNlZ0NqHr2rZi0gGMFqDwEVu.jpg"
                alt="Elementary school group gathering"
                width={1200}
                height={600}
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
        <EducationSection
          schoolName="Elementary School"
          period="Grades 1-6 (Age 6-12)"
          description="Elementary school was a transformative period where I developed strong academic foundations and lifelong learning skills. This is where I truly fell in love with learning, explored diverse subjects, and made meaningful friendships that lasted throughout my educational journey."
          achievements={achievements}
        />
      </main>
    </>
  )
}
