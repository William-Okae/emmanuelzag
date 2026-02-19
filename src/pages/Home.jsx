import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import PropertyCard from "../components/PropertyCard";

// Import property images from src/assets
import prop1 from "../assets/images/beds19.jpeg";
import prop2 from "../assets/images/bedss1.jpeg";
import prop3 from "../assets/images/spintex2.jpeg";
import prop4 from "../assets/images/land1.jpeg";
import prop5 from "../assets/images/land5.jpeg";
// Motion variants
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.3, delayChildren: 0.2 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

// Featured properties
const featuredProperties = [
  {
    id: 1,
    title: "3 Bedroom House",
    location: "Community 11, Tema",
    price: 850000,
    status: "For Sale",
    images: [prop1],
  },
  {
    id: 2,
    title: "2 Bedroom Apartment",
    location: "Community 25, Tema",
    price: 3500,
    status: "For Rent",
    images: [prop2],
  },
  {
    id: 3,
    title: "2 Bedroom Apartment Complex with Two Bathrooms",
    location: "Spintex Sakumono",
    price: 6500,
    status: "For Rent",
    images: [prop3],
  },
    {
    id: 4,
    title: "70 x 100 plot of land",
    location: "Tema Community 25",
    price: 550000,
    status: "For Sale",
    images: [prop4],
  },
  {
    id: 5,
    title: "70 x 100 plot of land",
    location: "Methodist Junction Tema community 25",
    price: 250000,
    status: "For Sale",
    images: [prop5],
  },
];

// Scroll indicator
function ScrollDown() {
  return (
    <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="w-6 h-6 border-b-2 border-r-2 border-white rotate-45"
      />
    </div>
  );
}

function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen w-full">
        <video
          src="/videos/hero.mp4"
          autoPlay
          muted
          loop
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 flex flex-col md:flex-row items-center justify-center h-full max-w-7xl mx-auto px-6 gap-10">
          {/* Text */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="text-center md:text-left max-w-lg"
          >
            <motion.h1
              variants={item}
              className="text-4xl md:text-5xl font-bold mb-6 text-white"
            >
              Trusted Real Estate Broker in{" "}
              <span className="text-primary">Tema</span>
            </motion.h1>

            <motion.p
              variants={item}
              className="text-gray-200 mb-8 text-lg"
            >
              We help you buy, sell, and rent properties with confidence.
              Residential and commercial properties across Tema and beyond.
            </motion.p>

            <motion.div
              variants={item}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link
                to="/properties"
                className="bg-primary text-white px-8 py-3 rounded-xl hover:bg-secondary transition"
              >
                View Properties
              </Link>
              <Link
                to="/contact"
                className="border border-white text-white px-8 py-3 rounded-xl hover:bg-white hover:text-primary transition"
              >
                Contact Us
              </Link>
            </motion.div>
          </motion.div>

          {/* Side Video */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="hidden md:block flex-1 h-96 rounded-2xl overflow-hidden shadow-lg"
          >
            <video
              src="/videos/hero.mp4"
              autoPlay
              muted
              loop
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>

        <ScrollDown />
      </section>

      {/* Featured Properties */}
      <section className="bg-gray-50 rounded-t-3xl shadow-inner mt-12 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-12 text-center">
            Featured Properties
          </h2>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}

            className="
              flex gap-6 overflow-x-auto pb-4
              md:grid md:grid-cols-3 md:gap-8
              md:overflow-visible
              snap-x snap-mandatory
            "
          >
            {featuredProperties.map((property) => (
              <div
                key={property.id}
                className="
                  flex-shrink-0 w-[85%] sm:w-[70%]
                  md:w-auto md:flex-shrink
                  snap-center
                "
              >
                <PropertyCard
                  property={property}
                  image={property.images[0]}
                />
              </div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default Home;
