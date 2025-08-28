import React from 'react'

type Props = {}

const Footer = (props: Props) => {
  return (
    <footer className='bg-neutral-900 text-neutral-400 border-t border-neutral-800'>
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="">
            <a href="/" className='inline-block mb-6'>
              <span className='text-purple-500 font-bold text-2xl'>
                Cine <span className='text-white'>Mix</span>
              </span>
            </a>
            <p className='mb-4 text-sm'>
              Discover and explore the latest movies around the world. CineMix gives you access to a vast collection of films across all genres.
            </p>
            <div className="flex space-x-4">
              <a href="" className='text-neutral-500 hover:text-purple-500 transitions-colors'>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.893-1.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-1.623 1.278-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                </svg>
              </a>

              <a href="" className='text-neutral-500 hover:text-purple-500 transitions-colors'>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849s-.012 3.584-.07 4.849c-.148 3.225-1.664 4.771-4.919 4.919-1.265.058-1.645.07-4.849.07s-3.584-.012-4.849-.07c-3.259-.148-4.771-1.693-4.919-4.919-.058-1.265-.069-1.645-.069-4.849s.011-3.584.069-4.849c.148-3.227 1.664-4.771 4.919-4.919 1.265-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.072 1.689-.072 4.948s.013 3.667.072 4.947c.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.947.072s3.667-.014 4.947-.072c4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.947s-.014-3.667-.073-4.949c-.197-4.354-2.617-6.782-6.979-6.979-1.28-.059-1.689-.073-4.947-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.791-4-4s1.791-4 4-4 4 1.791 4 4-1.791 4-4 4zm6.406-11.845c0 .796-.644 1.441-1.441 1.441-.796 0-1.441-.645-1.441-1.441 0-.796.645-1.441 1.441-1.441.797 0 1.441.645 1.441 1.441z" />
                </svg>
              </a>

              <a href="" className='text-neutral-500 hover:text-purple-500 transitions-colors'>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 
                  1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099
                  2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 
                  3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z
                  " />
                </svg>
              </a>
            </div>
          </div>

          <div className="">
            <h3 className='text-white font-semibold text-lg mb-4'>Quick Links</h3>
            <ul className='space-y-2 text-sm'>
              <li><a href="#" className='hover:text-purple-400 transition-all'>Home</a></li>
              <li><a href="#trending" className='hover:text-purple-400 transition-all'>Trending</a></li>
              <li><a href="#popular" className='hover:text-purple-400 transition-all'>Popular</a></li>
              <li><a href="#top-rated" className='hover:text-purple-400 transition-all'>Top Rated</a></li>
              <li><a href="#genres" className='hover:text-purple-400 transition-all'>Browse by Genre</a></li>
            </ul>
          </div>

          <div className="">
            <h3 className='text-white font-semibold text-lg mb-4'>Resources</h3>
            <ul>
              <li><a href="" className='hover:text-purple-400'>About</a></li>
              <li><a href="" className='hover:text-purple-400'>Contact</a></li>
              <li><a href="" className='hover:text-purple-400'>Blog</a></li>
              <li><a href="" className='hover:text-purple-400'>FAQ</a></li>
              <li><a href="" className='hover:text-purple-400'>Help Center</a></li>
            </ul>
          </div>

          <div className="">
            <h3 className='text-white font-semibold text-lg mb-4'>Newsletter</h3>
            <p className='text-sm mb-4'>Stay up to date with the latest movies an news</p>
            <form action="" className='space-y-3'>
              <div className="relative">
                <input type="email" placeholder="Your email address" className="w-full bg-neutral-700 border-neutral-700 text-white 
                  px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm" />
              </div>
              <button className="w-full bg-purple-600  hover:bg-purple-700 text-white py-2 rounded-lg transition-all text-sm">
                Subscribe
              </button>
            </form>
          </div>

          <div className="border-t border-neutral-800 mt-10 pt-6 flex flex-col md:flex-row justify-between">
            <p className="text-xs">
              &copy;CineMix. All rights reserverd. <br className='md:hidden' />
              <span className='hidden md:inline'>
                Powered by <a href="" className='text-purple-400 hover:text-purple-300'>TDMB API</a>
              </span>
            </p>
            <div className="flex space-x-4 mt-4 md:mt-0 text-xs">
              <a href="Privacy Policy" className='hover:text-purple-400 transition-all'>Privacy Policy</a>
              <a href="Tos" className='hover:text-purple-400 transition-all'>Terms of Services</a>
              <a href="Cookie Policy" className='hover:text-purple-400 transition-all'>Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer