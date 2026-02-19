import PageTransition from "../components/PageTransition";

function About() {
  return (
    <PageTransition>
      <section className="max-w-6xl mx-auto px-6 py-20">
        <h1 className="text-3xl font-bold mb-6">
          About Emmanuel Zagmills
        </h1>

        <p className="text-gray-700 max-w-3xl leading-relaxed mb-8">
          Emmanuel Zagmills is a professional real estate broker based in Tema,
          specializing in property sales, rentals, and advisory services.
          We connect clients to quality residential and commercial properties
          with honesty, professionalism, and market expertise.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-12">
          <div className="bg-white p-6 rounded-2xl shadow">
            <h3 className="font-semibold mb-2">
              Our Mission
            </h3>
            <p className="text-gray-600">
              To provide reliable and transparent real estate services.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow">
            <h3 className="font-semibold mb-2">
              Our Vision
            </h3>
            <p className="text-gray-600">
              To become a trusted name in Tema’s real estate market.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow">
            <h3 className="font-semibold mb-2">
              Our Values
            </h3>
            <p className="text-gray-600">
              Integrity, professionalism, and client satisfaction.
            </p>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

export default About;
