import PageTransition from "../components/PageTransition";
import MapEmbed from "../components/MapEmbed";


function Contact() {
  return (
    <PageTransition>
      <section className="max-w-6xl mx-auto px-6 py-20">
        <h1 className="text-3xl font-bold mb-6">
          Contact Emmanuel Zagmills
        </h1>

        <p className="text-gray-600 mb-12 max-w-2xl">
          Get in touch with a trusted real estate broker in Tema.
          We respond quickly to property inquiries, inspections,
          and negotiations.
        </p>

        <div className="grid md:grid-cols-2 gap-12">
          
          {/* Contact Actions */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow">
              <h3 className="font-semibold text-lg mb-2">
                Phone
              </h3>
              <p className="text-gray-600 mb-4">
                Call directly for urgent inquiries.
              </p>
              <a
                href="tel:+233246482828"
                className="inline-block bg-primary text-white px-6 py-3 rounded-xl hover:bg-secondary"
              >
                Call Now
              </a>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow">
              <h3 className="font-semibold text-lg mb-2">
                WhatsApp
              </h3>
              <p className="text-gray-600 mb-4">
                Chat for property listings and viewing schedules.
              </p>
              <a
                href="https://wa.me/233246482828"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block border border-primary text-primary px-6 py-3 rounded-xl hover:bg-primary hover:text-white"
              >
                Message on WhatsApp
              </a>
            </div>
          </div>

          {/* Trust Section */}
          <div className="bg-gray-100 p-8 rounded-2xl">
            <h3 className="text-xl font-semibold mb-4">
              Why Choose Emmanuel Zagmills
            </h3>

            <ul className="space-y-4 text-gray-700">
              <li>Experienced real estate broker in Tema</li>
              <li>Transparent pricing and negotiations</li>
              <li>Residential and commercial properties</li>
              <li>Client-focused service and guidance</li>
            </ul>

            <div className="mt-8">
              <p className="text-sm text-gray-600">
                Location
              </p>
              <p className="font-medium">
                Tema, Greater Accra Region, Ghana
              </p>
            </div>
          </div>

          <div className="mt-20">
            <h2 className="text-2xl font-semibold mb-6">
                Office Location
            </h2>

            <MapEmbed />
            </div>


        </div>
      </section>
    </PageTransition>
  );
}

export default Contact;
