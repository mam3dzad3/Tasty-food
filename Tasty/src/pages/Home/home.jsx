import { Navbar } from "../../components/layouts/Navbar/navbar";
import { FaInstagram } from "react-icons/fa6";
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { useState } from 'react';


export function Home() {
  const [activeMenu, setActiveMenu] = useState('main');
  const [currentSlide, setCurrentSlide] = useState(0);

  const testimonials = [
    {
      name: "Dennis Green",
      country: "Guests from Italy",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=500",
    },
    {
      name: "Sarah Smith",
      country: "Guests from France",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=500",
    },
    {
      name: "John Doe",
      country: "Guests from USA",
      image:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=500",
    },
  ];

  const menuData = {
    main: [
      {
        title: "Grilled Beef with potatoes",
        price: "$29",
        desc: "Meat, Potatoes, Rice, Tomato",
        image:
          "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=400",
      },
      {
        title: "Savory Watercress Chinese Pancakes",
        price: "$29",
        desc: "Meat, Potatoes, Rice, Tomato",
        image:
          "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=400",
      },
      {
        title: "Fruit Vanilla Ice Cream",
        price: "$29",
        desc: "Fresh fruit with vanilla cream",
        image:
          "https://images.unsplash.com/photo-1563805042-7684c019e1cb?q=80&w=400",
      },
      {
        title: "Soup With Vegetables And Meat",
        price: "$29",
        desc: "Vegetables, Meat, Spices",
        image:
          "https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=400",
      },
      {
        title: "Asian Hoisin Pork",
        price: "$29",
        desc: "Vegetables, Meat, Spices",
        image:
          "https://olivado.com/wp-content/uploads/2020/02/sticky-hoisin-pork-2000x2000.jpg",
      },
      {
        title: "Spicy Fried Rice & Bacon",
        price: "$29",
        desc: "Vegetables, Meat, Spices",
        image:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9SfgOFVc1fsJOki-fz0n8mVdo1unaZiOn4g&s",
      },
      {
        title: "Baked Lobster With A Garnish",
        price: "$29",
        desc: "Vegetables, Meat, Spices",
        image:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXYkww8kkg56mduC7-JDd0AXeJu1f51f4xcw&s",
      },
      {
        title: "Mango Chili Chutney",
        price: "$29",
        desc: "Vegetables, Meat, Spices",
        image:
          "https://www.egle.de/media/c6/a2/cf/1687856978/chutney-rezept.jpg",
      },

    ],

    dessert: [
      {
        title: "Chocolate Lava Cake",
        price: "$29",
        desc: "Rich dark chocolate with molten center",
        image:
          "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=400",
      },
      {
        title: "Strawberry Cheesecake",
        price: "$29",
        desc: "Creamy cheesecake with strawberries",
        image:
          "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=400",
      },
      {
        title: "Pizza Pie",
        price: "$29",
        desc: "Creamy cheesecake with strawberries",
        image:
          "https://images.aws.nestle.recipes/resized/2020_06_23T12_10_39_mrs_ImageRecipes_144032lrg_1080_850.jpg",
      },
      {
        title: "Sicilian Ricotta",
        price: "$29",
        desc: "Creamy cheesecake with strawberries",
        image:
          "https://www.vincenzosplate.com/wp-content/uploads/2023/10/1500x1500-Photo-19_3227-Italian-Ricotta-Cheesecake-V1.jpg",
      },
      {
        title: "Mango FLoat",
        price: "$29",
        desc: "Creamy cheesecake with strawberries",
        image:
          "https://www.nestlegoodnes.com/ph/sites/default/files/styles/1_1_768px_width/public/srh_recipes/a611186cdb1fbefb4cab1e5a7ac2c08c.jpg.webp?itok=5O5ECYFO",
      },
      {
        title: "Tiramisu",
        price: "$29",
        desc: "Creamy cheesecake with strawberries",
        image:
          "https://staticcookist.akamaized.net/wp-content/uploads/sites/22/2024/09/THUMB-VIDEO-2_rev1-56.jpeg",
      },
    ],

    drinks: [
      {
        title: "Old Fashioned",
        price: "$29",
        desc: "Bourbon, sugar, bitters",
        image:
          "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=400",
      },
      {
        title: "Mojito",
        price: "$29",
        desc: "Mint, lime, soda",
        image:
          "https://images.unsplash.com/photo-1575023782549-62ca0d244b39?q=80&w=400",
      },
      {
        title: "Cola",
        price: "$29",
        desc: "Mint, lime, soda",
        image:
          "https://www.shutterstock.com/image-photo/lviv-ukraine-february-6-2026-600nw-2725335277.jpg",
      },
      {
        title: "Tea",
        price: "$29",
        desc: "Mint, lime, soda",
        image:
          "https://www.aicr.org/wp-content/uploads/2020/06/peppermint-tea-on-teacup-1417945.jpg",
      },
      {
        title: "Beer",
        price: "$29",
        desc: "Mint, lime, soda",
        image:
          "https://m.media-amazon.com/images/I/71hpmbNG3PL._AC_UF894,1000_QL80_.jpg",
      },
      {
        title: "Orange Juice",
        price: "$29",
        desc: "Mint, lime, soda",
        image:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKd15w5UMzks6hFftWTbtJ7ZO_JuHyVpC6iA&s",
      },
    ],
  };

  return (
    <div className="bg-gray-100 min-h-screen">

      {/* Hero Section */}
      <section className="relative h-screen w-full flex flex-col justify-end">

        {/* Background */}
        <div className="absolute inset-0 z-0">

          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuC6JfyNlA47tiq5reIVrRDmirJS9tgi76ZtkAFedPuC_z9SGtRRTC_YIMHJNz-37TyRR3Q08hlnle2-y6e2KWODhGVqpSeu4qtD6hVlE3Pauz7_LGcSMDB7fBxrTc-d2fp19a5lcKdS0u2fhycKYqPtWZw803v4AqtsNpfNpOyBn9aq-ex09j7PXRLThXgy52x__iGr_0Ylc5UCAUO3qxvwJF_lPYoNzjblUxR6dUx6GoatzunEJLsbs0cREYtNYTk1ssQ-jJjECYY"
            alt="Restaurant Bar"
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-black/40"></div>

        </div>

        {/* Hero Content */}
        <div className="relative z-10 flex-grow flex flex-col items-center justify-center text-center px-4 pt-20">

          <h1 className="handwriting text-white text-4xl md:text-7xl lg:text-8xl max-w-5xl leading-tight mb-8">
            Book a table for yourself at a time convenient for you
          </h1>

          <button className="border border-white text-white px-10 py-3 text-lg hover:bg-white hover:text-black transition-colors">
            Book a table
          </button>

        </div>

        {/* Reservation Bar */}
        <div className="relative z-20 bg-[#fbb419] w-full py-8 md:py-12">

          <div className="container mx-auto px-6 md:px-12">

            <form className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">

              <div>
                <input
                  type="text"
                  placeholder="Name"
                  required
                  className="w-full bg-transparent border border-black/20 focus:border-black focus:ring-0 placeholder-black/60 text-black py-3 px-4"
                />
              </div>

              <div>
                <input
                  type="tel"
                  placeholder="Phone"
                  required
                  className="w-full bg-transparent border border-black/20 focus:border-black focus:ring-0 placeholder-black/60 text-black py-3 px-4"
                />
              </div>

              <div>
                <input
                  type="date"
                  required
                  className="w-full bg-transparent border border-black/20 focus:border-black focus:ring-0 text-black py-3 px-4"
                />
              </div>

              <div>
                <input
                  type="time"
                  required
                  className="w-full bg-transparent border border-black/20 focus:border-black focus:ring-0 text-black py-3 px-4"
                />
              </div>

              <div>
                <select className="w-full bg-transparent border border-black/20 focus:border-black focus:ring-0 text-black py-3 px-4 appearance-none">

                  <option value="">
                    Person
                  </option>

                  <option value="1">
                    1 Person
                  </option>

                  <option value="2">
                    2 Persons
                  </option>

                  <option value="3">
                    3 Persons
                  </option>

                  <option value="4">
                    4 Persons
                  </option>

                  <option value="5+">
                    5+ Persons
                  </option>

                </select>
              </div>

              <div>
                <button
                  type="submit"
                  className="w-full bg-white text-black py-3 px-4 font-semibold hover:bg-black hover:text-white transition-colors h-full"
                >
                  Book a table
                </button>
              </div>

            </form>

          </div>
        </div>
      </section>

      {/*About Chef */}
      <section className="bg-white py-20 md:py-32">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

            {/* Left Column: Image */}
            <div className="w-full">
              <img
                alt="Professional Chef"
                className="w-full h-auto object-cover"
                src="https://img.freepik.com/free-photo/chef-cooking-kitchen-while-wearing-professional-attire_23-2151208316.jpg?semt=ais_hybrid&w=740&q=80"
              />
            </div>

            {/* Right Column: Content */}
            <div className="max-w-xl">
              <span className="text-gray-400 font-semibold tracking-widest text-sm uppercase mb-4 block">
                About Tasty
              </span>

              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8 leading-tight">
                Our chef cooks the most delicious food for you
              </h2>

              <div className="space-y-6 text-gray-500 leading-relaxed text-lg">
                <p>
                  Far far away, behind the word mountains, far from the
                  countries Vokalia and Consonantia, there live the blind
                  texts. Separated they live in Bookmarksgrove right at the
                  coast of the Semantics, a large language ocean.
                </p>

                <p>
                  A small river named Duden flows by their place and supplies
                  it with the necessary regelialia. It is a paradisematic
                  country, in which roasted parts of sentences fly into your
                  mouth.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MENU */}
      <section className="bg-white py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-14">
            <span className="uppercase tracking-[4px] text-yellow-500 font-semibold">
              Our Menu
            </span>

            <h2 className="text-4xl md:text-5xl font-bold mt-3">
              Discover Our Exclusive Menu
            </h2>
          </div>

          {/* Tabs */}
          <div className="flex justify-center gap-4 mb-12 flex-wrap">
            {["main", "dessert", "drinks"].map((item) => (
              <button
                key={item}
                onClick={() => setActiveMenu(item)}
                className={`px-8 py-3 capitalize font-semibold transition duration-300 ${activeMenu === item
                  ? "bg-yellow-400 text-black"
                  : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                  }`}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Menu Items */}
          <div className="grid md:grid-cols-2 gap-8">
            {menuData[activeMenu].map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-4 border-b border-gray-200 pb-4"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-20 h-20 rounded-full object-cover"
                />

                <div className="flex-1">
                  <div className="flex justify-between items-center">
                    <h3 className="font-bold text-lg">{item.title}</h3>

                    <span className="text-yellow-500 font-bold">
                      {item.price}
                    </span>
                  </div>

                  <p className="text-gray-400 text-sm mt-1">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-16">
            <p className="text-gray-400 max-w-2xl mx-auto mb-8">
              Even the all-powerful Pointing has no control about the blind
              texts.
            </p>

            <button className="border border-yellow-400 text-yellow-500 px-8 py-3 uppercase tracking-widest hover:bg-yellow-400 hover:text-white transition duration-300">
              Make a Reservation
            </button>
          </div>
        </div>
      </section>

      {/* Specialties */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold">
            Our Specialties
          </h2>

          <p className="text-gray-500 mt-4">
            Discover our most delicious dishes
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: "Beef Steak",
              image:
                "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200",
              description:
                "Juicy grilled beef steak with vegetables and black pepper sauce.",
              price: "$18.00",
            },
            {
              title: "Chopsuey",
              image:
                "https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=1200",
              description:
                "Asian style noodles mixed with fresh vegetables and chicken.",
              price: "$14.00",
            },
            {
              title: "Roasted Chicken",
              image:
                "https://images.unsplash.com/photo-1527477396000-e27163b481c2?q=80&w=1200",
              description:
                "Perfectly roasted chicken served with creamy potato puree.",
              price: "$16.00",
            },
            {
              title: "Shrimp Salad",
              image:
                "https://images.unsplash.com/photo-1559847844-5315695dadae?q=80&w=1200",
              description:
                "Fresh shrimp salad with avocado, tomatoes and lemon dressing.",
              price: "$12.00",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white shadow-lg rounded-xl overflow-hidden hover:-translate-y-2 transition duration-300"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-56 w-full object-cover"
              />

              <div className="p-6 text-center">
                <h3 className="text-xl font-bold mb-3">
                  {item.title}
                </h3>

                <p className="text-gray-500 text-sm leading-6 mb-4">
                  {item.description}
                </p>

                <span className="text-yellow-500 font-bold tracking-wide">
                  FROM {item.price}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-white py-24 px-6">
        <div className="text-center mb-16">
          <span className="text-yellow-500 uppercase tracking-widest text-sm font-semibold">
            Guests Says
          </span>

          <h2 className="text-5xl font-bold mt-3">
            Our Satisfied Guests Says
          </h2>
        </div>

        <div className="max-w-xl mx-auto">
          <div className="bg-gray-50 rounded-2xl p-10 text-center shadow-lg">
            <img
              src={testimonials[currentSlide].image}
              alt={testimonials[currentSlide].name}
              className="w-24 h-24 rounded-full object-cover mx-auto mb-6"
            />

            <p className="text-gray-500 italic leading-8 mb-6">
              "Amazing food and excellent service. I really enjoyed the
              atmosphere and delicious meals!"
            </p>

            <h4 className="font-bold text-xl">
              {testimonials[currentSlide].name}
            </h4>

            <span className="text-gray-400">
              {testimonials[currentSlide].country}
            </span>
          </div>

          {/* Controls */}   {/* Slider hissesinde problrm var 
          
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prevSlide}
              className="bg-yellow-500 px-5 py-2 rounded-full"
            ></button>
          </div>
          
          */}
        </div>
      </section>

      {/* BLOG */}
      <section className="bg-gray-50 py-24 px-6">
        <div className="text-center mb-16">
          <span className="text-yellow-500 uppercase font-bold tracking-widest">
            Blog
          </span>

          <h2 className="text-5xl font-bold mt-4">Recent Blog</h2>
        </div>

        {/* Kartlar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              image:
                "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
              date: "July 7, 2018",
              title: "Best Steak Recipes For Dinner",
              button: "Read More",
            },

            {
              image:
                "https://images.unsplash.com/photo-1559339352-11d035aa65de",
              date: "August 14, 2019",
              title: "How To Make Delicious Pasta",
              button: "Read More",
            },

            {
              image:
                "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe",
              date: "January 22, 2020",
              title: "Fresh Salads For Healthy Life",
              button: "Read More",
            },
          ].map((blog, index) => (
            <div
              key={index}
              className="bg-white shadow-lg overflow-hidden rounded-xl"
            >
              <img
                src={blog.image}
                className="w-full h-64 object-cover"
                alt={blog.title}
              />

              <div className="p-6">
                <span className="text-gray-400 text-sm">
                  {blog.date}
                </span>

                <h3 className="text-2xl font-bold mt-4 mb-4">
                  {blog.title}
                </h3>

                <button className="text-yellow-500 font-bold hover:text-yellow-600 transition">
                  {blog.button}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* INSTAGRAM SECTION */}
      <section className="bg-white">
        <div className="flex justify-center items-center py-20 bg-gray-100">
          <div className="border border-gray-600 px-10 py-3">
            <h2 className="text-3xl font-light tracking-wide text-gray-700 uppercase">
              Instagram
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5">
          {[
            "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
            "https://images.unsplash.com/photo-1559339352-11d035aa65de",
            "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe",
            "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4",
            "https://images.unsplash.com/photo-1528605248644-14dd04022da1",
          ].map((image, index) => (
            <div
              key={index}
              className="relative group aspect-square overflow-hidden"
            >
              <img
                src={image}
                alt="Instagram food"
                className="w-full h-full object-cover"
              />

              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="material-symbols-outlined text-white text-3xl">
                  <FaInstagram />
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>


      {/* FOOTER */}
      <footer className="bg-[#222222] pt-24 pb-12 text-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

            {/* ABOUT */}
            <div>
              <h3 className="text-2xl font-bold mb-8">
                Tasty
              </h3>

              <p className="text-gray-400 leading-relaxed mb-8">
                Far far away, behind the word mountains, far from the countries
                Vokalia and Consonantia.
              </p>

              <div className="flex space-x-4">
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-yellow-500 transition"
                >
                  <FaTwitter className="w-5 h-5" />

                </a>

                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-yellow-500 transition"
                >
                    <FaFacebookF className="w-5 h-5" />
                  
                </a>

                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-yellow-500 transition"
                >
                  
                    <FaInstagram className="w-5 h-5" />
                    
                </a>
              </div>
            </div>

            {/* OPENING HOURS */}
            <div>
              <h3 className="text-xl font-bold mb-8 uppercase tracking-widest text-sm">
                Opening Hours
              </h3>

              <ul className="space-y-4 text-gray-400">
                {[
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday",
                  "Sunday",
                ].map((day, index) => (
                  <li
                    key={index}
                    className="flex justify-between"
                  >
                    <span>{day}</span>
                    <span>08:00 - 22:00</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CONTACT */}
            <div>
              <h3 className="text-xl font-bold mb-8 uppercase tracking-widest text-sm">
                Contact Information
              </h3>

              <ul className="space-y-4 text-gray-400">
                <li className="flex space-x-4">
                  <span className="material-symbols-outlined text-white">
                    location_on
                  </span>

                  <span>
                    198 West 21th Street, Suite 721 New York
                  </span>
                </li>

                <li className="flex space-x-4">
                  <span className="material-symbols-outlined text-white">
                    call
                  </span>

                  <span>+1 235 2355 98</span>
                </li>

                <li className="flex space-x-4">
                  <span className="material-symbols-outlined text-white">
                    mail
                  </span>

                  <span>info@yoursite.com</span>
                </li>
              </ul>
            </div>

            {/* NEWSLETTER */}
            <div>
              <h3 className="text-xl font-bold mb-8 uppercase tracking-widest text-sm">
                Newsletter
              </h3>

              <p className="text-gray-400 mb-8">
                Far far away, behind the word mountains.
              </p>

              <form className="relative">
                <input
                  type="email"
                  placeholder="Subscribe"
                  className="w-full bg-white/5 py-4 px-6 text-white placeholder-gray-500 outline-none"
                />

                <button
                  type="submit"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-yellow-500 transition"
                >
                  <span className="material-symbols-outlined">
                    send
                  </span>
                </button>
              </form>
            </div>
          </div>

          {/* COPYRIGHT */}
          <div className="border-t border-white/5 pt-12 text-center text-gray-500 text-sm">
            <p>
              Copyright © 2024 All rights reserved | Made with ❤️
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}