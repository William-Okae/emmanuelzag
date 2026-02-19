import { Link } from "react-router-dom";

function PropertyCard({ property, image }) {
  return (
    <Link to={`/properties/${property.id}`}>
      <div className="bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden hover:-translate-y-1">
        
        <div className="h-48 bg-gray-200">
          <img
            src={image}
            alt={property.title}
            className="w-full h-full object-cover rounded-t-2xl"
          />
        </div>

        <div className="p-5">
          <span
            className={`inline-block px-3 py-1 text-xs rounded-full mb-3 ${
              property.status === "For Sale"
                ? "bg-emerald-100 text-emerald-700"
                : "bg-blue-100 text-blue-700"
            }`}
          >
            {property.status}
          </span>

          <h3 className="text-lg font-semibold mb-1">{property.title}</h3>

          <p className="text-sm text-gray-500 mb-3">{property.location}</p>

          <p className="text-primary font-bold text-xl">
            GH₵ {property.price.toLocaleString()}
          </p>
        </div>
      </div>
    </Link>
  );
}

export default PropertyCard;
