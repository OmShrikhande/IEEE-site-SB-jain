import { ArrowRight, Calendar, Users, Award, Code } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-ieee-navy text-white py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1517048676732-d65bc937f952?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <div className="mb-6 inline-block bg-white/10 px-4 py-1 rounded-full text-sm font-medium backdrop-blur-sm">
              SB Jain Institute of Technology, Management & Research
            </div>
            <h1 className="text-4xl md:text-6xl font-bold font-heading mb-6 leading-tight">
              IEEE Computer Society <br />
              <span className="text-ieee-green">Student Chapter</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-8 font-light">
              "Advancing Technology for Humanity"
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/events" className="bg-ieee-green hover:bg-green-600 text-white px-8 py-3 rounded-full font-medium transition-all shadow-lg shadow-green-900/20">
                Explore Events
              </Link>
              <Link to="/about" className="bg-white/10 hover:bg-white/20 text-white px-8 py-3 rounded-full font-medium backdrop-blur-sm transition-all border border-white/20">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Snapshot */}
      <section className="py-16 md:py-24 bg-ieee-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold font-heading text-ieee-navy mb-4">Empowering Future Innovators</h2>
            <p className="text-gray-600 leading-relaxed">
              The IEEE Computer Society SB Jain Chapter is dedicated to fostering technological innovation and excellence for the benefit of humanity. We provide a platform for students to explore, learn, and grow in the field of computer science and engineering.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Code size={32} />, title: "Technical Events", desc: "Workshops, coding competitions, and hackathons." },
              { icon: <Users size={32} />, title: "Networking", desc: "Connect with industry experts and like-minded peers." },
              { icon: <Award size={32} />, title: "Skill Development", desc: "Enhance your technical and soft skills." },
              { icon: <Calendar size={32} />, title: "Regular Sessions", desc: "Weekly meetups and knowledge sharing sessions." }
            ].map((item, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 group">
                <div className="w-14 h-14 bg-ieee-navy/5 text-ieee-navy rounded-xl flex items-center justify-center mb-6 group-hover:bg-ieee-navy group-hover:text-white transition-colors">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-ieee-navy mb-3">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-ieee-navy to-blue-900 rounded-3xl p-8 md:p-16 text-white text-center overflow-hidden relative">
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold font-heading mb-6">Ready to start your journey?</h2>
              <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
                Join our community of developers, designers, and tech enthusiasts. Be part of the change.
              </p>
              <button className="bg-white text-ieee-navy px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors inline-flex items-center gap-2">
                Join IEEE CS Today <ArrowRight size={18} />
              </button>
            </div>
            {/* Decorative circles */}
            <div className="absolute top-0 right-0 -mt-20 -mr-20 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
