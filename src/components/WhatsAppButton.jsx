import { motion } from "framer-motion";

function WhatsAppButton() {
  const phoneNumber = "233246482828";
  const message = encodeURIComponent(
    "Hello Emmanuel Zagmills, I’m interested in a property. Please assist me."
  );

  return (
    <motion.a
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-green-500 shadow-lg hover:scale-110 transition"
      aria-label="Chat on WhatsApp"
    >
      {/* WhatsApp Icon */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        fill="white"
        className="w-7 h-7"
      >
        <path d="M16.003 3C9.384 3 4 8.383 4 15.003c0 2.647.865 5.086 2.325 7.06L4 29l7.147-2.252a11.94 11.94 0 0 0 4.856 1.01h.001c6.62 0 12.003-5.384 12.003-12.003C28.007 8.383 22.624 3 16.003 3zm0 21.85a9.89 9.89 0 0 1-4.992-1.354l-.357-.211-4.24 1.336 1.381-4.134-.233-.425a9.87 9.87 0 0 1-1.406-5.059c0-5.47 4.449-9.919 9.919-9.919 5.471 0 9.919 4.449 9.919 9.919 0 5.47-4.448 9.919-9.919 9.919zm5.456-7.403c-.299-.15-1.768-.873-2.041-.973-.272-.1-.47-.15-.668.15-.198.299-.767.973-.94 1.172-.173.2-.347.224-.646.075-.299-.15-1.262-.465-2.402-1.484-.887-.79-1.486-1.764-1.66-2.063-.173-.299-.018-.46.13-.61.134-.133.299-.347.449-.521.149-.174.198-.299.298-.498.1-.2.05-.374-.025-.523-.075-.15-.668-1.612-.915-2.21-.242-.582-.487-.503-.668-.512l-.57-.01c-.198 0-.522.075-.796.374-.273.299-1.045 1.022-1.045 2.493 0 1.471 1.07 2.892 1.219 3.092.149.199 2.107 3.218 5.106 4.513.713.307 1.269.49 1.703.627.716.228 1.368.196 1.883.119.575-.085 1.768-.723 2.017-1.422.248-.698.248-1.297.173-1.422-.075-.125-.273-.2-.572-.349z" />
      </svg>
    </motion.a>
  );
}

export default WhatsAppButton;
