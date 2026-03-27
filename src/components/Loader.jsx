function Loader() {
  return (
    <div className="flex justify-center items-center pt-20">
      <div
        role="status"
        className="max-w-sm p-4 border rounded-lg shadow animate-pulse md:p-6"
      >
        <div className="flex items-center justify-center h-48 max-w-sm bg-gray-200 rounded-lg mb-4 sm:mb-6">
          <svg
            className="w-11 h-11 text-gray-400"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeWidth="2"
              strokeLinejoin="round"
              d="M10 3v4a1 1 0 0 1-1 1H5m14-4v16a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7.914a1 1 0 0 1 .293-.707l3.914-3.914A1 1 0 0 1 9.914 3H18a1 1 0 0 1 1 1Z"
            />
          </svg>
          <span className="sr-only">Loading...</span>
        </div>

        <div className="h-2.5 bg-gray-200 rounded-full w-48 mb-4"></div>
        <div className="h-2 bg-gray-200 rounded-full mb-2.5"></div>
        <div className="h-2 bg-gray-200 rounded-full mb-2.5"></div>
        <div className="h-2 bg-gray-200 rounded-full"></div>

        <span className="sr-only">Loading...</span>
      </div>
    </div>
  );
}

export default Loader;