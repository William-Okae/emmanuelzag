import { motion } from "framer-motion";
import PropertyCard from "./PropertyCard";

// Import images from src/assets
import beds19 from "../assets/beds19.jpeg";
import beds20 from "../assets/beds20.jpeg";
import beds18 from "../assets/beds18.jpeg";

// Featured properties
const featuredProperties = [
  {
    id: 1,
    title: "2 Bedroom Apartment Complex with 3 Bathrooms",
    location: "Community 25, Tema",
    price: 850000,
    status: "For Rent",
    images: [beds19],
  },
  {
    id: 2,
    title: "2 Bedroom Apartment",
    location: "Community 25, Tema",
    price: 3500,
    status: "For Rent",
    images: [beds20],
  },
  {
    id: 3,
    title: "Luxury Family Home",
    location: "Community 18, Tema",
    price: 1200000,
    status: "For Sale",
    images: [beds18],
  },
];

function FeaturedCarousel() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="flex gap-6 overflow-x-auto py-6 snap-x snap-mandatory"
    >
      {featuredProperties.map((property) => (
        <div key={property.id} className="flex-shrink-0 w-80 snap-start">
          <PropertyCard property={property} image={property.images[0]} />
        </div>
      ))}
    </motion.div>
  );
}

export default FeaturedCarousel;
