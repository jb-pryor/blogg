//imports
import Link from "next/link";

//this page will display all my blog posts

export default function Home() {
  return (
    <>
      <Link href="/" className="font-serif">Go Back</Link>
      <h2 className="font-serif text-7xl text-center">Table of Contents</h2>
      <div className="flex mt-10 gap-100 justify-center font-serif">
        <div>
          <h2>Weekly Updates</h2>
          <ul>
            <li>

            </li>
          </ul>
        </div>
        <div>
          <h2>Other Blogs</h2>
        </div>
      </div>
    </>
  );
}