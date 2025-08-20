import Link from 'next/link'

function about() {
  return (
    <div className='w-[50%] h-screen bg-blue-600 flex flex-col items-center justify-center'>
      I am a full stack developer with a passion for building web applications.
      <Link href="/">Go back to home</Link>
    </div>
  )
}

export default about
