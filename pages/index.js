import Link from "next/link"


function index() {
  return (
    <div className="w-[50%] h-screen bg-red-600 flex flex-col items-center justify-center">
      <h1 className="text-[100px] font-bold">Welcome to home page</h1>
      <Link href="/about">About me</Link>
    </div>
  )
}

export default index
