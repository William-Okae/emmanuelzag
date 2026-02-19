import { useParams, Link } from "react-router-dom";
import PageTransition from "../components/PageTransition";
import PropertyGallery from "../components/PropertyGallery";

// Import local images from src/assets
import beds1 from "../assets/images/beds1.jpeg";
import beds2 from "../assets/images/beds2.jpeg";
import beds3 from "../assets/images/beds3.jpeg";
import beds4 from "../assets/images/beds4.jpeg";
import beds5 from "../assets/images/beds5.jpeg";
import beds6 from "../assets/images/beds6.jpeg";
import beds7 from "../assets/images/beds7.jpeg";
import beds8 from "../assets/images/beds8.jpeg";
import beds9 from "../assets/images/beds9.jpeg";
import beds10 from "../assets/images/beds10.jpeg";
import beds11 from "../assets/images/beds11.jpeg";
import beds12 from "../assets/images/beds12.jpeg";
import beds13 from "../assets/images/beds13.jpeg";
import beds14 from "../assets/images/beds14.jpeg";
import beds15 from "../assets/images/beds15.jpeg";
import beds16 from "../assets/images/beds16.jpeg";
import beds17 from "../assets/images/beds17.jpeg";
import beds19 from "../assets/images/beds19.jpeg";
import beds20 from "../assets/images/beds20.jpeg";
import beds18 from "../assets/images/beds18.jpeg";
import bedss1 from "../assets/images/bedss1.jpeg";
import bedss2 from "../assets/images/bedss2.jpeg";
import bedss3 from "../assets/images/bedss3.jpeg";
import bedss4 from "../assets/images/bedss4.jpeg";
import bedss5 from "../assets/images/bedss5.jpeg";
import bedss6 from "../assets/images/bedss6.jpeg";
import bedss7 from "../assets/images/bedss7.jpeg";
import bedscompound from "../assets/images/bedscompound.jpeg";
import bedscompound2 from "../assets/images/bedscompound2.jpeg";
import bedscompound3 from "../assets/images/bedscompound3.jpeg";
import spintex1 from "../assets/images/spintex1.jpeg";
import spintex2 from "../assets/images/spintex2.jpeg";
import spintex3 from "../assets/images/spintex3.jpeg";
import spintex4 from "../assets/images/spintex4.jpeg";
import spintex5 from "../assets/images/spintex5.jpeg";
import spintex6 from "../assets/images/spintex6.jpeg";
import spintex7 from "../assets/images/spintex7.jpeg";
import spintexpool from "../assets/images/spintexpool.jpeg";
import land1 from "../assets/images/land1.jpeg";
import land2 from "../assets/images/land2.jpeg";
import land3 from "../assets/images/land3.jpeg";
import land4 from "../assets/images/land4.jpeg";
import land5 from "../assets/images/land5.jpeg";
import land6 from "../assets/images/land6.jpeg";
import land7 from "../assets/images/land7.jpeg";
import land8 from "../assets/images/land8.jpeg";

const properties = [
  {
    id: 1,
    title: " 2 Bedroom Apartment Complex with Three Bathrooms ",
    location: "Tema Community 25",
    price: 4000,
    status: "For Rent",
    description: "2 bedroom apartment complex with 3 bathrooms Location Tema community 25  price 4,000 cedis per month",
    images: [beds15, beds16, beds17, beds18, beds20, beds19, beds18, beds1, beds2, beds3, beds4, beds5, beds6, beds7, beds8, beds9, beds10, beds11, beds12, beds13, beds14], // imported from src/assets
  },
  {
    id: 2,
    title: "2 Bedroom Apartment Complex with Two Bathrooms",
    location: "Community 25, Tema",
    price: 3500,
    status: "For Rent",
    description: "Newly built 2 bedroom apartment complex with two bathrooms Location Tema community 25 Price 3,500 cedis including service charge there will be air-conditioning and wardrobe as well so put all in the description",
    images: [bedss1, bedss2, bedss3, bedss4, bedss5, bedss6, bedss7, bedscompound, bedscompound2, bedscompound3], // imported from src/assets
  },
  {
    id: 3,
    title: "3 Bedroom Apartment Complex with Two Bathrooms",
    location: "Spintex Sakumono",
    price: 6500,
    status: "For Rent",
    description: "2 bedroom apartment complex with two bathrooms location Spintxe Sakumono price 6500 cedis including service charge, it also comes with a pool",
    images: [spintex1, spintex2, spintex3, spintex4, spintex5, spintex6, spintex7, spintexpool ], // in public/images
  },
  {
    id: 4,
    title: "70 x 100 plot of land",
    location: "Tema Community 25",
    price: 550000,
    status: "For Sale",
    description: "70 x 100 plot of land in Tema Community 25, price 550,000 cedis",
    images: [land1, land2, land3, land4], // in public/images
  },
  {
    id: 5,
    title: "70 x 100 plot of land",
    location: "Methodist Junction Tema community 25",
    price: 250000,
    status: "For Sale",
    description: "70 x 100 plot of land in Tema Community 25, price 250,000 cedis",
    images: [land5, land6, land7, land8], // in public/images
  },
];

function PropertyDetails() {
  const { id } = useParams();
  const property = properties.find((item) => item.id === Number(id));

  if (!property) {
    return (
      <PageTransition>
        <div className="max-w-4xl mx-auto px-6 py-20">
          <p>Property not found.</p>
          <Link to="/properties" className="text-primary">
            Back to properties
          </Link>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <section className="max-w-5xl mx-auto px-6 py-20">
        <Link
          to="/properties"
          className="text-sm text-primary mb-6 inline-block"
        >
          Back to properties
        </Link>

        {/* Property Image Gallery */}
        <PropertyGallery images={property.images} className="mb-8" />

        <h1 className="text-3xl font-bold mb-2">{property.title}</h1>

        <p className="text-gray-500 mb-4">{property.location}</p>

        <p className="text-primary text-2xl font-bold mb-6">
          GH₵ {property.price.toLocaleString()}
        </p>

        <p className="text-gray-700 leading-relaxed">{property.description}</p>

        <div className="mt-10 flex gap-4">
          <Link
            to="/contact"
            className="bg-primary text-white px-6 py-3 rounded-xl hover:bg-secondary"
          >
            Contact Broker
          </Link>
        </div>
      </section>
    </PageTransition>
  );
}

export default PropertyDetails;
