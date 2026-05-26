import Image from 'next/image'
import { Navbar } from '@/components/navbar'
import { EducationSection } from '@/components/sections/education-section'

export default function KindergartenPage() {
  const achievements = [
    {
      title: 'First Days of School',
      description: 'Started my educational journey in a vibrant kindergarten environment, making my first school friends and learning fundamental social skills.',
    },
    {
      title: 'Alphabet & Numbers',
      description: 'Mastered the basics of letters and numbers, building the foundation for reading and counting that would shape my early learning.',
    },
    {
      title: 'Creative Expression',
      description: 'Developed artistic skills through painting, drawing, and craft projects, expressing my creativity and imagination freely.',
    },
    {
      title: 'Social Development',
      description: 'Learned to share, take turns, and cooperate with peers during group activities and playtime adventures.',
    },
    {
      title: 'Music & Movement',
      description: 'Participated in singing, dancing, and rhythmic activities that helped develop coordination and a love for music.',
    },
    {
      title: 'Kindergarten Graduation',
      description: 'Proudly completed kindergarten and prepared for the exciting journey ahead in elementary school.',
    },
  ]

  return (
    <>
      <Navbar />
      <main>
        <div className="py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto mb-12">
            <div className="rounded-lg overflow-hidden shadow-lg">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/kindergarden-oFiTw2YPHq1rnMoDphJ0nipj64BEwz.jpg"
                alt="Kindergarten memories"
                width={1200}
                height={800}
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
        <EducationSection
          schoolName="Kindergarten"
          period="Age 5-6"
          description="The beginning of my educational adventure, where I discovered the joy of learning, made lasting friendships, and developed foundational skills. Kindergarten was filled with play-based learning, colorful classrooms, and the excitement of exploring a new world."
          achievements={achievements}
        />
      </main>
    </>
  )
}
