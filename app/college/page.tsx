import Image from 'next/image'
import { Navbar } from '@/components/navbar'
import { EducationSection } from '@/components/sections/education-section'

export default function CollegePage() {
  const achievements = [
    {
      title: 'University Enrollment',
      description: 'Admitted to and enrolled at a prestigious university, beginning the pursuit of a Bachelor\'s degree in Computer Science.',
    },
  ]

  return (
    <>
      <Navbar />
      <main>
        <div className="py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto mb-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="rounded-lg overflow-hidden shadow-lg">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/college3-xm1jXJoIIXUyleHt92E3PbHGW1xPbX.jpg"
                  alt="College classroom group photo"
                  width={500}
                  height={600}
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="rounded-lg overflow-hidden shadow-lg">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/college-tU0MiPugvQUKWvdGyX5GHOgNb4BL2f.jpg"
                  alt="College rooftop group selfie"
                  width={500}
                  height={600}
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="rounded-lg overflow-hidden shadow-lg">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/college4-1zgLfXNH4TNfgE5mFa9vDo42P8fPfr.jpg"
                  alt="College teaching area group photo"
                  width={500}
                  height={600}
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="rounded-lg overflow-hidden shadow-lg">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/college6-jvH3aVn0RWPdsOzOIG2NgvmN9Nf0D2.jpg"
                  alt="College classroom casual group"
                  width={500}
                  height={600}
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="rounded-lg overflow-hidden shadow-lg">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/college2-9iBJxupLj3KTN5xh32GKIadlNpNW2r.jpg"
                  alt="College outdoor group activity"
                  width={500}
                  height={600}
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="rounded-lg overflow-hidden shadow-lg">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/college5-TSTy6o9P0pEMSxbyCW6kFWYjJXcwcj.jpg"
                  alt="College selfie group moment"
                  width={500}
                  height={600}
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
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
