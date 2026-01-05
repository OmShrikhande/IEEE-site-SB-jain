import { useState } from 'react';
import { Calendar, Clock, Inbox } from 'lucide-react';
import eventsData from '../data/events.json';

const Events = () => {
  const [filter, setFilter] = useState('all'); // all, upcoming, completed

  const filteredEvents = eventsData.filter(event => {
    if (filter === 'all') return true;
    return event.status === filter;
  });

  const upcomingEvents = eventsData.filter(event => event.status === 'upcoming');
  const completedEvents = eventsData.filter(event => event.status === 'completed');

  return (
    <div className="bg-ieee-light min-h-screen py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold font-heading text-ieee-navy mb-4">Our Events</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover our latest workshops, hackathons, and seminars designed to enhance your technical skills.
          </p>
        </div>

        {upcomingEvents.length === 0 && completedEvents.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <Inbox size={48} className="text-gray-300 mb-4" />
            <h3 className="text-xl font-bold text-gray-500">No events found</h3>
          </div>
        )}

        {/* Upcoming Events Section */}
        {upcomingEvents.length > 0 && (
          <div className="mb-20">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-1.5 h-8 bg-ieee-green rounded-full"></div>
              <h2 className="text-2xl font-bold text-ieee-navy">Upcoming Events</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {upcomingEvents.map(event => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          </div>
        )}

        {/* Past Events Section */}
        {completedEvents.length > 0 && (
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-1.5 h-8 bg-blue-500 rounded-full"></div>
              <h2 className="text-2xl font-bold text-ieee-navy">Past Events</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {completedEvents.map(event => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const EventCard = ({ event }) => {
  const isUpcoming = event.status === 'upcoming';
  
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 group flex flex-col h-full">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={event.image} 
          alt={event.title} 
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
        />
        <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-white ${isUpcoming ? 'bg-ieee-green' : 'bg-gray-500'}`}>
          {event.status}
        </div>
      </div>
      <div className="p-6 flex-grow flex flex-col">
        <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
          <div className="flex items-center gap-1">
            <Calendar size={14} />
            <span>{new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
          </div>
        </div>
        <h3 className="text-xl font-bold text-ieee-navy mb-3 line-clamp-2">{event.title}</h3>
        <p className="text-gray-600 text-sm mb-6 line-clamp-3 flex-grow">{event.description}</p>
        
        {isUpcoming ? (
          <button className="w-full py-2.5 rounded-lg border-2 border-ieee-navy text-ieee-navy font-semibold hover:bg-ieee-navy hover:text-white transition-colors">
            Register Now
          </button>
        ) : (
          <button className="w-full py-2.5 rounded-lg border border-gray-200 text-gray-500 font-medium hover:bg-gray-50 transition-colors">
            View Details
          </button>
        )}
      </div>
    </div>
  );
};

export default Events;
