import teamData from '../data/team.json';

const Team = () => {
  return (
    <div className="bg-ieee-light min-h-screen py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold font-heading text-ieee-navy mb-4">Our Team</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Meet the dedicated individuals working behind the scenes to make this chapter a success.
          </p>
        </div>

        <div className="space-y-20">
          {teamData.map((category, index) => (
            <section key={index} className="relative">
              {/* Category Title with decorative lines */}
              <div className="flex items-center justify-center mb-12">
                <div className="h-px bg-gray-300 w-16 md:w-32"></div>
                <h2 className="px-6 text-2xl md:text-3xl font-bold text-ieee-navy uppercase tracking-wider text-center">
                  {category.category}
                </h2>
                <div className="h-px bg-gray-300 w-16 md:w-32"></div>
              </div>

              {/* Members Grid - Centered */}
              <div className="flex flex-wrap justify-center gap-10 md:gap-16">
                {category.members.map((member) => (
                  <div key={member.id} className="flex flex-col items-center group w-48">
                    {/* Circular Profile Image */}
                    <div className="relative mb-5">
                      <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-white shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105 group-hover:border-ieee-navy/10 relative z-10">
                        <img 
                          src={member.image} 
                          alt={member.name} 
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      </div>
                      {/* Decorative ring behind */}
                      <div className="absolute inset-0 rounded-full border-2 border-ieee-navy/20 scale-110 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                    </div>
                    
                    {/* Member Info */}
                    <div className="text-center">
                      <h3 className="text-lg font-bold text-ieee-navy mb-1 group-hover:text-ieee-green transition-colors">
                        {member.name}
                      </h3>
                      <p className="text-ieee-green font-medium text-sm uppercase tracking-wide">
                        {member.role}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Team;
