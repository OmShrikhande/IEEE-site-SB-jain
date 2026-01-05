import { ArrowRight, Calendar, Users, Award, Code, Zap, Globe, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section - Header */}
      <section className="relative py-20 lg:py-32 overflow-hidden" style={{ backgroundColor: '#FFDB58' }}>
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1517048676732-d65bc937f952?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="mb-6 inline-block bg-white/90 text-ieee-navy px-6 py-2 rounded-full text-sm font-medium shadow-lg backdrop-blur-sm animate-fade-in">
              SB Jain Institute of Technology, Management & Research
            </div>
            <h1 className="text-4xl md:text-6xl font-bold font-heading mb-6 leading-tight text-ieee-navy animate-slide-up">
              IEEE Computer Society <br />
              <span className="text-ieee-navy">Student Chapter</span>
            </h1>
            <p className="text-lg md:text-xl text-ieee-gray mb-8 font-light max-w-2xl mx-auto bg-white/80 p-4 rounded-xl backdrop-blur-sm shadow-md animate-bounce-in">
              "Advancing Technology for Humanity"
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/events" className="bg-ieee-navy hover:bg-ieee-navy/90 text-white px-8 py-3 rounded-full font-medium transition-all shadow-lg hover:shadow-xl hover:scale-105 animate-fade-in">
                Explore Events <ArrowRight className="inline ml-2" size={18} />
              </Link>
              <Link to="/about" className="bg-white hover:bg-ieee-light text-ieee-navy px-8 py-3 rounded-full font-medium shadow-md transition-all border border-ieee-navy/20 hover:scale-105 animate-fade-in delay-200">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-white/70 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-ieee-navy mb-4 animate-slide-up">Empowering Future Innovators</h2>
            <p className="text-ieee-gray leading-relaxed font-medium animate-fade-in">
              The IEEE Computer Society SB Jain Chapter is dedicated to fostering technological innovation and excellence for the benefit of humanity. We provide a platform for students to explore, learn, and grow in the field of computer science and engineering.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Code size={32} />, title: "Technical Events", desc: "Workshops, coding competitions, and hackathons.", color: "text-ieee-navy" },
              { icon: <Users size={32} />, title: "Networking", desc: "Connect with industry experts and like-minded peers.", color: "text-ieee-green" },
              { icon: <Award size={32} />, title: "Skill Development", desc: "Enhance your technical and soft skills.", color: "text-ieee-navy" },
              { icon: <Calendar size={32} />, title: "Regular Sessions", desc: "Weekly meetups and knowledge sharing sessions.", color: "text-ieee-green" }
            ].map((item, index) => (
              <div key={index} className="p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all group hover:-translate-y-2 animate-slide-up text-white" style={{ backgroundColor: '#00629B', animationDelay: `${index * 0.1}s` }}>
                <div className="w-14 h-14 bg-white/20 text-white rounded-xl flex items-center justify-center mb-6 group-hover:bg-white group-hover:text-ieee-navy transition-colors">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-white/80 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-ieee-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="animate-fade-in">
              <div className="text-4xl md:text-5xl font-bold mb-2 text-ieee-navy">500+</div>
              <div className="text-ieee-gray">Active Members</div>
            </div>
            <div className="animate-fade-in delay-200">
              <div className="text-4xl md:text-5xl font-bold mb-2 text-ieee-navy">50+</div>
              <div className="text-ieee-gray">Events Conducted</div>
            </div>
            <div className="animate-fade-in delay-400">
              <div className="text-4xl md:text-5xl font-bold mb-2 text-ieee-navy">10+</div>
              <div className="text-ieee-gray">Years of Excellence</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - Footer */}
      <section className="py-16" style={{ backgroundColor: '#FFDB58' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center relative shadow-2xl overflow-hidden transform transition-transform hover:scale-[1.01] animate-bounce-in p-8 md:p-16 rounded-3xl bg-white/10 backdrop-blur-sm">
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold font-heading mb-6 drop-shadow-md text-ieee-navy">Ready to start your journey?</h2>
              <p className="text-ieee-navy mb-8 max-w-2xl mx-auto text-lg">
                Join our community of developers, designers, and tech enthusiasts. Be part of the change.
              </p>
              <button className="bg-ieee-navy text-white px-8 py-3 rounded-full font-bold hover:bg-ieee-navy/90 transition-colors inline-flex items-center gap-2 shadow-lg hover:shadow-xl animate-pulse">
                Join IEEE CS Today <ArrowRight size={18} />
              </button>
            </div>
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-white/20 rounded-full blur-2xl animate-pulse"></div>
            <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-ieee-green/20 rounded-full blur-2xl animate-pulse delay-700"></div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
