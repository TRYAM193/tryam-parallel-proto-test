import { useState, useEffect } from 'react';
import { FaSun, FaMoon, FaLaptop } from 'react-icons/fa'; // For theme toggle icons

type Theme = 'light' | 'dark' | 'system';

function App() {
  const [theme, setTheme] = useState<Theme>(() => {
    // Initialize theme from localStorage or system preference on client-side
    if (typeof window !== 'undefined') {
      const storedTheme = localStorage.getItem('theme');
      if (storedTheme) return storedTheme as Theme;
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'light'; // Default for SSR or initial load without window
  });

  useEffect(() => {
    const root = document.documentElement;
    const updateRootClasses = (isDark: boolean) => {
      if (isDark) {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
    };

    if (theme === 'system') {
      localStorage.removeItem('theme');
      root.removeAttribute('data-theme'); // Let CSS media query handle it
      // Apply system preference immediately
      updateRootClasses(window.matchMedia('(prefers-color-scheme: dark)').matches);
    } else {
      localStorage.setItem('theme', theme);
      root.setAttribute('data-theme', theme);
      updateRootClasses(theme === 'dark');
    }

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleSystemChange = (e: MediaQueryListEvent) => {
      if (theme === 'system') {
        updateRootClasses(e.matches);
      }
    };
    mediaQuery.addEventListener('change', handleSystemChange);
    return () => mediaQuery.removeEventListener('change', handleSystemChange);
  }, [theme]);

  const handleThemeChange = (newTheme: Theme) => {
    setTheme(newTheme);
  };

  const smoothScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 70, // Adjust for fixed header height for better UX
        behavior: 'smooth'
      });
    }
  };

  const navLinks = [
    { name: 'Digital Menu', id: 'menu' },
    { name: 'Table Booking', id: 'booking' },
    { name: 'Loyalty Rewards', id: 'rewards' }
  ];

  return (
    <div className="min-h-screen bg-brand-light-bg text-brand-text-light dark:bg-brand-dark-bg dark:text-brand-text-dark transition-colors duration-300 font-sans">
      {/* Navbar - Fixed at top, uses backdrop-blur for a modern feel */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-brand-light-bg/80 dark:bg-brand-dark-bg/80 backdrop-blur-md shadow-sm p-4 flex justify-between items-center transition-colors duration-300">
        <h1 className="text-2xl font-bold text-brand-primary dark:text-brand-primary-dark">Parallel Cafe</h1>
        <div className="flex items-center space-x-4">
          {/* Desktop Navigation Links */}
          <ul className="hidden md:flex space-x-6">
            {navLinks.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => smoothScrollTo(link.id)}
                  className="text-brand-text-light dark:text-brand-text-dark hover:text-brand-primary dark:hover:text-brand-primary-dark transition-colors duration-200"
                >
                  {link.name}
                </button>
              </li>
            ))}
          </ul>

          {/* Theme Toggle - Styled as per ArchitectUX and UI Designer specifications */}
          <div className="flex bg-gray-200 dark:bg-gray-700 rounded-full p-1 shadow-inner theme-toggle" role="radiogroup" aria-label="Theme selection">
            <button
              className={`p-2 rounded-full transition-all duration-300 ${theme === 'light' ? 'bg-brand-primary text-white' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'}`}
              onClick={() => handleThemeChange('light')}
              aria-label="Switch to light theme" role="radio" aria-checked={theme === 'light'}
            >
              <FaSun />
            </button>
            <button
              className={`p-2 rounded-full transition-all duration-300 ${theme === 'dark' ? 'bg-brand-primary text-white' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'}`}
              onClick={() => handleThemeChange('dark')}
              aria-label="Switch to dark theme" role="radio" aria-checked={theme === 'dark'}
            >
              <FaMoon />
            </button>
            <button
              className={`p-2 rounded-full transition-all duration-300 ${theme === 'system' ? 'bg-brand-primary text-white' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'}`}
              onClick={() => handleThemeChange('system')}
              aria-label="Switch to system theme" role="radio" aria-checked={theme === 'system'}
            >
              <FaLaptop />
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content Area - Padded to avoid overlap with fixed navbar */}
      <main className="pt-[80px]">
        {/* Hero Section - Full viewport height, engaging background image with overlay */}
        <section className="relative h-[60vh] flex items-center justify-center text-center overflow-hidden bg-cover bg-center" style={{
          backgroundImage: `url(https://picsum.photos/seed/cafe/1920/1080)` // Using picsum.photos as image source
        }}>
          <div className="absolute inset-0 bg-black opacity-50"></div>
          <div className="relative z-10 text-white p-8 rounded-lg max-w-2xl">
            <h2 className="text-5xl font-extrabold mb-4 drop-shadow-lg">Welcome to Parallel Cafe</h2>
            <p className="text-xl mb-8 drop-shadow-md">Your daily escape for exquisite coffee and delightful bites.</p>
            <button
              onClick={() => smoothScrollTo('menu')}
              className="bg-brand-primary dark:bg-brand-primary-dark text-white font-bold py-3 px-8 rounded-full text-lg hover:scale-105 transition-transform duration-300 shadow-lg"
            >
              Explore Our Menu
            </button>
          </div>
        </section>

        {/* Digital Menu Section - Responsive grid layout for menu items */}
        <section id="menu" className="container mx-auto py-16 px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-brand-text-light dark:text-brand-text-dark">Our Digital Menu</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden card">
                <img src={`https://picsum.photos/seed/menu${i}/400/300`} alt={`Menu Item ${i + 1}`} className="w-full h-48 object-cover"/>
                <div className="p-6">
                  <h3 className="text-2xl font-semibold mb-2 text-brand-primary dark:text-brand-primary-dark">Delicious Item {i + 1}</h3>
                  <p className="text-gray-700 dark:text-gray-300 mb-4">A brief description of this mouth-watering dish or beverage.</p>
                  <span className="text-xl font-bold text-brand-text-light dark:text-brand-text-dark">$XX.YY</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Table Booking Form Section - Centered form with clear labels and inputs */}
        <section id="booking" className="bg-gray-100 dark:bg-gray-900 py-16 px-4">
          <div className="container mx-auto">
            <h2 className="text-4xl font-bold text-center mb-12 text-brand-text-light dark:text-brand-text-dark">Reserve Your Table</h2>
            <form className="max-w-md mx-auto bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md">
              <div className="mb-6">
                <label htmlFor="name" className="block text-gray-700 dark:text-gray-300 text-sm font-bold mb-2">Name:</label>
                <input type="text" id="name" name="name" className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 dark:text-gray-200 leading-tight focus:outline-none focus:shadow-outline bg-gray-50 dark:bg-gray-700 border-gray-300 dark:border-gray-600 form-input" placeholder="Your Name" />
              </div>
              <div className="mb-6">
                <label htmlFor="email" className="block text-gray-700 dark:text-gray-300 text-sm font-bold mb-2">Email:</label>
                <input type="email" id="email" name="email" className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 dark:text-gray-200 leading-tight focus:outline-none focus:shadow-outline bg-gray-50 dark:bg-gray-700 border-gray-300 dark:border-gray-600 form-input" placeholder="your@example.com" />
              </div>
              <div className="mb-6">
                <label htmlFor="date" className="block text-gray-700 dark:text-gray-300 text-sm font-bold mb-2">Date:</label>
                <input type="date" id="date" name="date" className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 dark:text-gray-200 leading-tight focus:outline-none focus:shadow-outline bg-gray-50 dark:bg-gray-700 border-gray-300 dark:border-gray-600 form-input" />
              </div>
              <div className="mb-6">
                <label htmlFor="time" className="block text-gray-700 dark:text-gray-300 text-sm font-bold mb-2">Time:</label>
                <input type="time" id="time" name="time" className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 dark:text-gray-200 leading-tight focus:outline-none focus:shadow-outline bg-gray-50 dark:bg-gray-700 border-gray-300 dark:border-gray-600 form-input" />
              </div>
              <div className="mb-6">
                <label htmlFor="guests" className="block text-gray-700 dark:text-gray-300 text-sm font-bold mb-2">Number of Guests:</label>
                <input type="number" id="guests" name="guests" min="1" max="10" className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 dark:text-gray-200 leading-tight focus:outline-none focus:shadow-outline bg-gray-50 dark:bg-gray-700 border-gray-300 dark:border-gray-600 form-input" defaultValue="2" />
              </div>
              <div className="flex items-center justify-center">
                <button type="submit" className="bg-brand-primary dark:bg-brand-primary-dark text-white font-bold py-3 px-8 rounded-full hover:scale-105 transition-transform duration-300 focus:outline-none focus:shadow-outline shadow-lg btn btn--primary">
                  Book Now
                </button>
              </div>
            </form>
          </div>
        </section>

        {/* Loyalty Rewards Page - Clear information layout with call to action */}
        <section id="rewards" className="container mx-auto py-16 px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-brand-text-light dark:text-brand-text-dark">Loyalty Rewards Program</h2>
          <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md max-w-3xl mx-auto card">
            <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">Join our exclusive Parallel Cafe Loyalty Rewards program and start earning points with every purchase! It's our way of saying thank you for being a valued customer.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div>
                <h3 className="text-2xl font-semibold text-brand-primary dark:text-brand-primary-dark mb-3">How it Works:</h3>
                <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2">
                  <li>Earn 1 point for every $1 spent.</li>
                  <li>Accumulate points to unlock exciting rewards.</li>
                  <li>Receive special birthday treats and exclusive offers.</li>
                </ul>
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-brand-primary dark:text-brand-primary-dark mb-3">Your Rewards:</h3>
                <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2">
                  <li>100 points: Free Small Coffee</li>
                  <li>250 points: Free Pastry</li>
                  <li>500 points: $10 Off Your Order</li>
                  <li>1000 points: Exclusive Cafe Merch</li>
                </ul>
              </div>
            </div>
            <p className="text-center text-lg text-gray-700 dark:text-gray-300">Sign up today and start enjoying the perks!</p>
            <div className="flex justify-center mt-6">
              <button className="bg-brand-primary dark:bg-brand-primary-dark text-white font-bold py-3 px-8 rounded-full hover:scale-105 transition-transform duration-300 shadow-lg btn btn--primary">
                Sign Up Now
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer - Standard copyright and current year */}
      <footer className="bg-gray-200 dark:bg-gray-800 py-8 text-center text-gray-600 dark:text-gray-400 text-sm transition-colors duration-300">
        <p>&copy; {new Date().getFullYear()} Parallel Cafe Prototype v2. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
