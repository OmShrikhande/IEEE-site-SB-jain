import { Target, Eye, Globe, BookOpen, Users, Award, Calendar, TrendingUp } from 'lucide-react';

const About = () => {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-ieee-navy via-blue-800 to-ieee-navy text-white py-20 relative overflow-hidden animate-fade-in">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center opacity-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center animate-slide-up">
            <h1 className="text-4xl md:text-6xl font-bold font-heading mb-6 text-center bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">About Us</h1>
            <p className="text-xl text-gray-300 text-center max-w-3xl mx-auto font-light">
              We are a community of students, educators, and professionals dedicated to advancing technology for the benefit of humanity.
            </p>
          </div>
        </div>
        {/* Animated background elements */}
        <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full animate-bounce-in"></div>
        <div className="absolute bottom-10 right-10 w-16 h-16 bg-ieee-green/20 rounded-full animate-pulse"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-24">
        {/* Stats Section */}
        <section className="bg-gradient-to-r from-ieee-light to-white rounded-3xl p-8 md:p-12 shadow-lg animate-slide-up">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { icon: <Users size={32} />, number: '500+', label: 'Members' },
              { icon: <Award size={32} />, number: '25+', label: 'Events' },
              { icon: <Calendar size={32} />, number: '5+', label: 'Years' },
              { icon: <TrendingUp size={32} />, number: '100%', label: 'Growth' }
            ].map((stat, index) => (
              <div key={index} className="group">
                <div className="w-16 h-16 bg-gradient-to-br from-ieee-navy to-ieee-green rounded-2xl flex items-center justify-center text-white mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-ieee-navy mb-2">{stat.number}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* About IEEE CS */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center animate-fade-in">
          <div className="animate-slide-up">
            <div className="w-16 h-16 bg-gradient-to-br from-ieee-navy to-blue-600 rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg">
              <Globe size={32} />
            </div>
            <h2 className="text-3xl font-bold text-ieee-navy mb-6">IEEE Computer Society</h2>
            <div className="prose prose-lg text-gray-600">
              <p className="mb-4">
                The IEEE Computer Society is the premier source for information, inspiration, and collaboration in computer science and engineering. Connecting members worldwide, the Computer Society empowers the people who advance technology by delivering tools for individuals at all stages of their professional careers.
              </p>
              <p>
                Our trusted resources include international conferences, peer-reviewed publications, a robust digital library, globally recognized standards, and continuous learning opportunities.
              </p>
            </div>
          </div>
          <div className="relative animate-bounce-in">
            <div className="absolute inset-0 bg-gradient-to-br from-ieee-green/20 to-blue-200/20 rounded-3xl transform translate-x-4 translate-y-4"></div>
            <img 
              src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
              alt="IEEE Computer Society" 
              className="rounded-3xl shadow-xl relative z-10 w-full hover:scale-105 transition-transform duration-300"
            />
          </div>
        </section>

        {/* About SB Jain */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center md:flex-row-reverse animate-fade-in">
          <div className="order-2 md:order-1 relative animate-bounce-in">
             <div className="absolute inset-0 bg-gradient-to-br from-ieee-navy/20 to-green-200/20 rounded-3xl transform -translate-x-4 translate-y-4"></div>
            <img 
              src="https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
              alt="SB Jain Institute" 
              className="rounded-3xl shadow-xl relative z-10 w-full hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="order-1 md:order-2 animate-slide-up">
            <div className="w-16 h-16 bg-gradient-to-br from-ieee-green to-green-500 rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg">
              <BookOpen size={32} />
            </div>
            <h2 className="text-3xl font-bold text-ieee-navy mb-6">SB Jain Institute</h2>
            <div className="prose prose-lg text-gray-600">
              <p className="mb-4">
                S. B. Jain Institute of Technology, Management and Research (SBJITMR) is a premier institute in Nagpur, committed to excellence in technical education and research. 
              </p>
              <p>
                The institute fosters an environment of innovation and critical thinking, preparing students to become industry leaders and responsible citizens. The IEEE CS student chapter at SB Jain extends this mission by providing specialized opportunities in the computing field.
              </p>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="bg-gradient-to-br from-ieee-light via-white to-ieee-light rounded-3xl p-8 md:p-12 shadow-xl animate-slide-up">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="group hover:scale-105 transition-transform duration-300">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-4 bg-gradient-to-br from-ieee-navy to-blue-600 text-white rounded-xl shadow-lg animate-pulse">
                  <Target size={28} />
                </div>
                <h3 className="text-2xl font-bold text-ieee-navy">Our Mission</h3>
              </div>
              <p className="text-gray-600 leading-relaxed text-lg">
                To foster technological innovation and excellence for the benefit of humanity. We aim to be the essential provider of technical information, community services, and personalized services to the world's computing professionals.
              </p>
            </div>
            <div className="group hover:scale-105 transition-transform duration-300">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-4 bg-gradient-to-br from-ieee-green to-green-500 text-white rounded-xl shadow-lg animate-pulse">
                  <Eye size={28} />
                </div>
                <h3 className="text-2xl font-bold text-ieee-navy">Our Vision</h3>
              </div>
              <p className="text-gray-600 leading-relaxed text-lg">
                To be the leading provider of technical information, community services, and personalized services to the world's computing professionals. We envision a future where technology is accessible, inclusive, and used for the greater good.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
