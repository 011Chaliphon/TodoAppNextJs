import Link from "next/link";

const Navbar = () => {
  return (
    <>
    <div className="flex justify-between border-2 border-t-gray-400 my-4">
        <div className="flex gap-4">
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
        </div>  

        <div className="flex gap-4">
            <Link href="/login">Login</Link>
            <Link href="/register">Register</Link>
        </div>
    
    </div>
    </>
  )
}
export default Navbar