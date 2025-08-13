


import Image from "next/image";




const HomePage = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Image
                src="/image-logo.jpg"
                alt="Image Identifier Logo"
                width={40}
                height={40}
                className="mr-3"
              />
              <h1 className="text-2xl font-bold text-blue-600">
                Image Identifier
              </h1> 
            </div>
            <nav>
              <ul className="flex space-x-4">
                <li>
                  <a
                    href="#"
                    className="text-gray-600 hover:text-blue-600 transition duration-150 ease-in-out"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="#how-it-works"
                    className="text-gray-600 hover:text-blue-600 transition duration-150 ease-in-out"
                  >
                    How It Works
                  </a>
                </li>
                <li>
                  <a
                    href="#features"
                    className="text-gray-600 hover:text-blue-600 transition duration-150 ease-in-out"
                  >
                    Features
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </header>
      </div>
  );
}

export default HomePage;