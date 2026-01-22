import about1 from "../assets/images/aboutus1.png";
import about2 from "../assets/images/about2.png";
import about3 from "../assets/images/about3.png";

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-32">

        {/* Section 1 — Our Team and Mission */}
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="flex justify-center">
            <img src={about1} alt="Our Team and Mission" className="w-full max-w-lg" />
          </div>

          <div>
            <h2 className="text-5xl font-bold text-blue-600 mb-6">
              Our Team and Mission
            </h2>

            <div className="w-16 h-1 bg-blue-600 mb-8"></div>

            <p className="text-gray-800 text-xl leading-relaxed mb-6">
              We are team of hard-working professionals who have wealth of
              industry experience and professional education and training aimed
              at providing our structured solution needed for business all at
              under one roof.
            </p>

            <p className="text-gray-800 text-xl leading-relaxed mb-6">
              At Square Software Solutions, we view ourselves as stewards of your
              resources. Whether you are a Federal Agency requiring a DCAA-proof
              audit trail, or a Private Sector firm needing a lean ERP
              implementation, our promise remains the same:
            </p>

            <p className="text-gray-900 text-xl font-semibold">
              Innovation without Risk.
            </p>

            <p className="text-gray-800 text-xl mt-4">
              We don't just build software and systems. We build trust.
            </p>
          </div>
        </div>

        {/* Section 2 — Community Involvement */}
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-5xl font-bold text-blue-600 mb-6">
              Community Involvement
            </h2>

            <div className="w-16 h-1 bg-blue-600 mb-8"></div>

            <p className="text-gray-900 text-2xl font-semibold mb-4">
              Giving back to the community:
            </p>

            <p className="text-gray-800 text-xl leading-relaxed">
              Squaresoftwaresolutions is a proud supporter of St. Jude research
              Hospital, Animal Shelters, Elderly care and Toy for Tots Program.
              We are incredibly thankful for our clients for making these
              donations possible.
            </p>
          </div>

          <div className="flex justify-center">
            <img src={about2} alt="Community Involvement" className="w-full max-w-lg" />
          </div>
        </div>

        {/* Section 3 — Clients We Serve */}
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="flex justify-center">
            <img src={about3} alt="Clients We Serve" className="w-full max-w-lg" />
          </div>

          <div>
            <h2 className="text-5xl font-bold text-blue-600 mb-6">
              Clients We Serve
            </h2>

            <div className="w-16 h-1 bg-blue-600 mb-8"></div>

            <p className="text-gray-800 text-xl leading-relaxed">
              Mission-Focused Client Success From Federal agencies, State
              clients to Commercial enterprises, we bridge the gap between IT,
              Finance, and Audit. Our commitment to mission success is proven:
              81% of our work comes from repeat business. We don't just sign
              contracts; we build legacies based on trust and performance.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
