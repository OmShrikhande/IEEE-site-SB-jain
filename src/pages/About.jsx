import { Target, Eye, Globe, BookOpen } from 'lucide-react';

const About = () => {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <div className="bg-ieee-navy text-white py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold font-heading mb-6 text-center">About Us</h1>
          <p className="text-xl text-gray-300 text-center max-w-3xl mx-auto font-light">
            We are a community of students, educators, and professionals dedicated to advancing technology for the benefit of humanity.
          </p>
        </div>
        {/* Background Pattern */}
        <div className="absolute top-0 left-0 w-full h-full opacity-5 bg-[url('https://www.transparenttextures.com/patterns/circuit-board.png')]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-24">
        {/* About IEEE CS */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="w-16 h-16 bg-ieee-navy/10 rounded-2xl flex items-center justify-center text-ieee-navy mb-6">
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
          <div className="relative">
            <div className="absolute inset-0 bg-ieee-green/10 rounded-3xl transform translate-x-4 translate-y-4"></div>
            <img 
              src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
              alt="IEEE Computer Society" 
              className="rounded-3xl shadow-xl relative z-10 w-full"
            />
          </div>
        </section>

        {/* About SB Jain */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center md:flex-row-reverse">
          <div className="order-2 md:order-1 relative">
             <div className="absolute inset-0 bg-ieee-navy/10 rounded-3xl transform -translate-x-4 translate-y-4"></div>
            <img 
              src="https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
              alt="SB Jain Institute" 
              className="rounded-3xl shadow-xl relative z-10 w-full"
            />
          </div>
          <div className="order-1 md:order-2">
            <div className="w-16 h-16 bg-ieee-green/10 rounded-2xl flex items-center justify-center text-ieee-green mb-6">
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
        <section className="bg-ieee-light rounded-3xl p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-ieee-navy text-white rounded-xl shadow-lg">
                  <Target size={24} />
                </div>
                <h3 className="text-2xl font-bold text-ieee-navy">Our Mission</h3>
              </div>
              <p className="text-gray-600 leading-relaxed text-lg">
                To foster technological innovation and excellence for the benefit of humanity. We aim to be the essential provider of technical information, community services, and personalized services to the world's computing professionals.
              </p>
            </div>
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-ieee-green text-white rounded-xl shadow-lg">
                  <Eye size={24} />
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
