export function Navbar() {
  return (
    <div className="bg-gray-100 ">

      {/* Custom Styles */}
      <style>
        {`
          :root {
            --brand-dark: #333333;
            --brand-accent: #fbb419;
          }

          @keyframes fill-header {
            from {
              background-color: transparent;
              backdrop-filter: blur(0px);
            }

            to {
              background-color: var(--brand-dark);
              backdrop-filter: blur(8px);
            }
          }

          [data-purpose='main-navigation'] {
            background-color: transparent;
            animation: fill-header linear both;
            animation-timeline: scroll();
            animation-range: 0 100px;
          }

          .nav-link {
            transition: color 0.3s ease;
            font-weight: 400;
            letter-spacing: 0.025em;
          }

          .nav-link:hover {
            color: var(--brand-accent);
          }
        `}
      </style>

      {/* Navigation Header */}
      <header
        className="w-full h-[92px] flex items-center top-0 z-[1000] fixed"
        data-purpose="main-navigation"
      >

        <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">

          {/* Logo */}
          <div
            className="flex-shrink-0"
            data-purpose="logo-container"
          >
            <a
              href="#"
              className="inline-block border-2 border-white px-4 py-1"
            >
              <span className="text-white text-2xl font-semibold tracking-tight">
                Tasty
              </span>
            </a>
          </div>

          {/* Navigation Menu */}
          <nav data-purpose="main-menu">
            <ul className="flex space-x-6 lg:space-x-10 text-white text-base">

              <li>
                <a
                  href="#"
                  aria-current="page"
                  className="nav-link text-[#fbb419]"
                >
                  Home
                </a>
              </li>

              <li>
                <a href="#" className="nav-link">
                  Menu
                </a>
              </li>

              <li>
                <a href="#" className="nav-link">
                  Specialties
                </a>
              </li>

              <li>
                <a href="#" className="nav-link">
                  Reservation
                </a>
              </li>

              <li>
                <a href="#" className="nav-link">
                  Blog
                </a>
              </li>

              <li>
                <a href="#" className="nav-link">
                  About
                </a>
              </li>

              <li>
                <a href="#" className="nav-link">
                  Contact
                </a>
              </li>

            </ul>
          </nav>

        </div>
      </header>
    </div>
  );
}