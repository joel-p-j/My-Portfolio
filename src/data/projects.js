/**
 * Projects Data
 * 
 * To add a new project:
 * Simply add a new object to the array below.
 * 
 * For images:
 * - Use Unsplash: https://unsplash.com/ (append ?w=800&q=80 to the URL)
 * - Or add your own image to /public folder and use "/image-name.jpg"
 */

export const projects = [

    {
    title: "Event Management with QR Verification",
    tech: ["React JS", "Django", "Python", "PostgreSQL", "QR Code"],
    description: "A full-stack Event Management System that allows users to create, discover, book events, and manage tickets with secure authentication and admin control.",
    links: { 
      demo: "#", 
      code: "https://github.com/joel-p-j/EMS-WEBSITE" 
    }, 
    image: "/projects/EventManagement.png",
    gradient: "from-gray-500 to-gray-900"
  },

    {
    title: "E-commerce Shopping Website",
    tech: ["React JS", "State Management", "Shopping Cart", "Responsive Design"],
    description: "A fully functional shopping platform featuring dynamic product listings, cart management, modal interactions, and a mobile-first design.",
    links: { 
      demo: "https://ecommerceshoppingwebsite-nxyg6xuwe-joel-p-josephs-projects.vercel.app", 
      code: "https://github.com/joel-p-j/Ecommerce-Web-application-using-React" 
    },
    image: "/projects/EcommerceWebsite.png",
    gradient: "from-blue-500 to-indigo-900"
  },

  {
    title: "Employee Management System",
    tech: ["React JS",  "CSS Modules", "Responsive Design"],
    description: "A dynamic movie streaming interface integrating the TMDB API to display live movie content, trending carousels, and trailer previews.",
    links: { 
      demo: "https://employee-management-system-cn07j7jlv-joel-p-josephs-projects.vercel.app", 
      code: "https://github.com/joel-p-j/Netflix-basic-clone" 
    }, 
    image: "/projects/EMS.png",
    gradient: "from-orange-500 to-red-900"
  },
  {
    title: "Pet Vista",
    tech: ["JavaScript", "UI/UX", "Responsive Design"],
    description: "A comprehensive pet care and shopping platform featuring product browsing, detailed pet profiles, and an intuitive user interface for pet lovers.",
    links: { 
      demo: "https://pet-vista-kx2c4t1gj-joel-p-josephs-projects.vercel.app", 
      code: "https://github.com/joel-p-j/PET_VISTA" 
    },
    image: "/projects/PetVista.png",
    gradient: "from-purple-500 to-pink-900"
  },
  {
    title: "Contact Saver",
    tech: ["React JS", "Local Storage", "CRUD Operations", "Material UI"],
    description: "A contact management application with full CRUD functionality, allowing users to save, edit, delete, and search contacts with persistent storage.",
    links: { 
      demo: "https://contact-saver-jhxorwt0u-joel-p-josephs-projects.vercel.app", 
      code: "https://github.com/joel-p-j/Contact-Saver" 
    },
    image: "/projects/ContactSaver.png",
    gradient: "from-cyan-500 to-blue-900"
  },

  {
    title: "Weather App",
    tech: ["JavaScript", "Weather API","HTML", "CSS"],
    description: "A real-time weather application providing current weather conditions, forecasts, and location-based weather data with a clean, modern interface.",
    links: { 
      demo: "https://weather-app-2yob93epg-joel-p-josephs-projects.vercel.app", 
      code: "https://github.com/joel-p-j/WEATHER-APP" 
    },
    image: "/projects/WeatherApp.png",
    gradient: "from-sky-500 to-blue-900"
  },
  {
    title: "Currency Converter",
    tech: ["JavaScript", "Currency API", "Real-time Data"],
    description: "A currency conversion tool with real-time exchange rates, supporting multiple currencies and providing accurate conversion calculations.",
    links: { 
      demo: "https://currency-converter-djtssam8x-joel-p-josephs-projects.vercel.app", 
      code: "https://github.com/joel-p-j/CURRENCY-CONVERTER" 
    },
    image: "/projects/CurrencyConverter.png",
    gradient: "from-green-500 to-emerald-900"
  },

];
