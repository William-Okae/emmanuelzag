import PropertyCard from "../components/PropertyCard";
import PageTransition from "../components/PageTransition";

// Import images from src/assets
import beds19 from "../assets/images/beds19.jpeg";
import bedss1 from "../assets/images/bedss1.jpeg";
import spintex2 from "../assets/images/spintex2.jpeg";
import land1 from "../assets/images/land1.jpeg";
import land5 from "../assets/images/land5.jpeg";
const properties = [
  {
    id: 1,
    title: "2 Bedroom Apartment Complex with 3 Bathrooms",
    location: "Community 15, Tema",
    price: 4000,
    status: "For Rent",
    description: "Spacious family house with modern finishing.",
    images: [beds19],
  },
  {
    id: 2,
    title: "2 Bedroom Apartment Complex with Two Bathrooms",
    location: "Community 25, Tema",
    price: 3500,
    status: "For Rent",
    description: "Well-located apartment close to main roads.",
    images: [bedss1],
  },
  {
    id: 3,
    title: "2 Bedroom Apartment Complex with Two Bathrooms",
    location: "Spintex Sakumono",
    price: 6500,
    status: "For Rent",
    description: "2 bedroom apartment complex with two bathrooms location Spintxe Sakumono price 6500 cedis including service charge, it also comes with a pool",
    images: [spintex2], // public folder
  },
  {
    id: 4,
    title: "70 x 100 plot of land",
    location: "Tema Community 25",
    price: 550000,
    status: "For Sale",
    description: "70 x 100 plot of land in Tema Community 25, price 550,000 cedis",
    images: [land1], // in public/images
  },
    {
    id: 5,
    title: "70 x 100 plot of land",
    location: "Methodist Junction Tema community 25",
    price: 250000,
    status: "For Sale",
    description: "70 x 100 plot of land in Tema Community 25, price 250,000 cedis",
    images: [land5], // in public/images
  },
];

function Properties() {
  return (
    <PageTransition>
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h1 className="text-3xl font-bold mb-10">Available Properties</h1>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              image={property.images[0]} // Use first image as card thumbnail
            />
          ))}
        </div>
      </section>
    </PageTransition>
  );
}

export default Properties;
