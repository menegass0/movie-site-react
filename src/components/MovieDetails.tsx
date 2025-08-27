import React from 'react'

type Props = {}

const MovieDetails = (props: Props) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bbg-neutral-900/95 backdrop-blur-sm overflow-auto">
      <div className="relative w-full max-w-5xl bg-neutral-800 rounded-lg shadow-xl max-h-[900vh] overflow-hidden">
        {/* CloseButton */}
        <button className="absolute top-4 right-4 z-10 p-2 rounded-full bg-neutral-700/80 text-white hover:bg-neutral-600/80 transition-all">
          <svg xmlns='http://www.w3.org/2000/svg' fill='none' className="h-6 w-6" viewBox='0 0 24 24' stroke='currentColor'>
            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M6 18L18 6M6 6l12 12'></path>
          </svg>
        </button>

        {/* Conditional Rendering */}
        <div className="flex items-center justify-between h-96">
          <div className="animate-pulse">
            <div className="w-16 h-16 border border-purple-500 border-t-transparent rounded-full animate-spin">
              <p>Loading Details</p>
            </div>
          </div>
          {/* If */}
          <div className="flex items-center justify-center h-96">
            <div className="text-center">
              <svg xmlns='http://www.w3.org/2000/svg' fill='none' className="h-16 w-16 mx-auto text-red-500" viewBox='0 0 24 24' stroke="currentColor">
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 9v2m0 4h-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z'></path>
              </svg>
              <h2 className='text-xl font-bold mt-4' >Failed to Load Movie Details</h2>
              <p className='mt-2 text-neutral-400 '>Error</p>
              <button className="bt-6 bg-purple-600 hover:bg-purple-700 text-white px-6 rounded-md">Close</button>
            </div>
          </div>
          {/* Else */}
          <div className="">
            {/* Backdrop Header */}
            <div className="relative h-72 md:h-96 w-full">
              {/* COnditional Rendering */}
              <img src="" alt="" className='w-full hfull object-cover' />
              {/* Else */}
              <div className="w-full h-full bg-neutral-700"></div>

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-800 via-neutral-800/70 to-transparent"></div>
            </div>

            <div className="p-6 md:p-8">
              <div className="md:flex gap-8 -mt-32 md:-mt-48 relative">
                {/* Poster */}
                <div className="w-32 md:w-64 flex-shrink-0 mb-4 md:mb-0">
                  <div className="rounded-lg overflow-hidden shadow-lg border border-neutral-700">
                    {/* Conditional Rendering */}
                    <img src="" alt="" className='w-full h-auto' />
                    {/* Else */}
                    <div className="w-full aspect-[2/3] bg-neutral-700 flex items-center justify-center">
                      No Poster Available
                    </div>
                  </div>
                </div>

                {/* Movie Info */}
                <div className="flex-1">
                  <h1 className="text-3xl md:text-4xl font-bold text-white">
                    Movie Title
                    {/* Conditional Rendering */}
                    <span className="text-neutral-400 font-normal ml-2"></span>
                  </h1>


                  {/* Rating and Other data */}
                  <div className="flex flex-wrap gap-x-4 gap-y-2 mt-3 text-sm items-center">
                    {/* Conditional Rendering */}
                    <div className="flex items-center">
                      <svg xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20" className="svg h-3 w-3 text-yellow-500" fill="currentColor">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.811l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.691l1.07-3.292z"></path>
                      </svg>
                      <span className='ml-1 font-medium'>Movie Rating</span>
                    </div>

                    {/* Else */}
                    <span className='text-neutral-300'>Movie Runtime</span>
                    {/* Conditional Rendeing */}
                    <span className='text-neutral-300'>Movie Release Date</span>
                    {/* Conditional Rendeing */}
                    <span className='bg-red-500 text-white text-xs px-2 py-0.5 rounded'>+18</span>
                  </div>

                  {/* Genres */}
                  {/* Conditional Rendering */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="bg-neutral-700 text-neutral-300 px-3 py-1 rounded-full text-xs">
                      Genre Name
                    </span>
                  </div>

                  {/* Tagline */}
                  <p className='mt-4 text-neutral-400 italic'> Movies Tagline</p>

                  {/* OverView */}
                  <div className="mt-6">
                    <div className="text-xl font-semibold text-white mb-2">Overview</div>
                    <p className="text-neutral-300">Movie Overview</p>
                  </div>

                  {/* Buttons */}
                  <div className="mt-8 flex flex-wrap gap-3">
                    <button className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg flex items-center gap-2 transition-colors">
                      <svg className="h-5 w-5" xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='currentColor'>
                        <path fillRule='evenodd' clipRule="evenodd" d='M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z'></path>
                      </svg>
                      Watch Now
                    </button>
                    <div className="bg-neutral-700 hover:bg-neutral-600 text-white px-6 py-3 rounded-lg flex items-center gap-2 transition-all">
                      <svg className="h-5 w-5" xmlns='http://www.w3.org/2000/svg' stroke='currentColor' viewBox='0 0 24 24' fill='none'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 4v16m8-8H4'></path>
                      </svg>
                      Add to Watchlist
                    </div>
                  </div>
                </div>

                {/* Additional Details */}

                <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="">
                    <h2 className='text-xl font-semibold text-white mb-4'>Details</h2>
                    <div className="space-y-4">
                      {/* Conditional Rendering */}
                      <div className="text-neutral-400 text-sm mb-1">
                        <h3 className='text-neutral-400 text-sm mb-1'>Production Companies</h3>
                        <p className='text-white'>
                          Movie Production Contrie
                        </p>
                      </div>
                      <div className="text-neutral-400 text-sm mb-1">
                        <h3 className='text-neutral-400 text-sm mb-1'>Languages</h3>
                        <p className='text-white'>
                          Language
                        </p>
                      </div>
                      <div className="text-neutral-400 text-sm mb-1">
                        <h3 className='text-neutral-400 text-sm mb-1'>Budget</h3>
                        <p className='text-white'>
                          Movie Budget
                        </p>
                      </div>
                      <div className="text-neutral-400 text-sm mb-1">
                        <h3 className='text-neutral-400 text-sm mb-1'>Revenue</h3>
                        <p className='text-white'>
                          Revenue
                        </p>
                      </div>

                      <div className="text-neutral-400 text-sm mb-1">
                        <h3 className='text-neutral-400 text-sm mb-1'>Status</h3>
                        <p className='text-white'>
                          Status
                        </p>
                      </div>
                      <div className="text-neutral-400 text-sm mb-1">
                        <h3 className='text-neutral-400 text-sm mb-1'>Original Language</h3>
                        <p className='text-white'>
                          Original Language
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Right Column */}
                  <div className="">
                    <h2 className="text-xl font-semibold text-white mb-4">Rating</h2>
                    {/* Conditional Rendering */}
                    <div className="flex items-center">
                      <div className="w-24 h-24 rounded-full border-4 border-purple-500 flex items-center justify-center mr-4">
                        <span className="text-3xl font-bold">
                          Movie Rating
                        </span>
                      </div>
                      <div className="">
                        <p className='text-neutral-300'>Votes</p>
                        <div className="w-full bg-neutral-700 rounded-full h-2.5 mt-2">
                          <div className="bg-purple-600 h-2.5 rounded-full"></div>
                        </div>
                      </div>
                    </div>
                    {/* Else */}
                    <p className='text-neutral-400'>No Rating Available</p>
                  </div>

                  {/* IMDB and Homage Page Link */}
                  <div className="mt-8 space-y-4">
                    {/* Conditional Rendering */}
                    <a href="" className='inline-flex items-center bg-neutral-700 hover:bg-neutral-600 text-white px-4 py-2 rounded transition-all'>
                      <svg className="h-5 w-5 mr-2" xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20" fill="none" stroke='currentColor'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9-9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9'></path>
                      </svg>
                      Official Website
                    </a>
                    {/* Conditional Rendering */}
                    <a href="" className='inline-flex items-center bg-yellow-700 hover:bg-yellow-600 text-white px-4 py-2 rounded transition-colors'>

                      View on IMDB
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MovieDetails