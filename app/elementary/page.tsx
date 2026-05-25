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
