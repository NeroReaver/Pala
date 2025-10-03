import React, { useState } from 'react';
import { Calendar, MapPin, Clock, Users, ExternalLink, Filter } from 'lucide-react';
import styles from './Events.module.scss';

interface Event {
  id: number;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  type: 'discord' | 'reddit' | 'demo' | 'solidarity' | 'online' | 'fundraiser';
  attendees: number;
  image: string;
  link: string;
  platform?: string;
}

const Events = (): React.ReactElement => {
  const [selectedType, setSelectedType] = useState<string>('all');
  
  const events: Event[] = [
    {
      id: 1,
      title: 'Global Palestine Solidarity March',
      description: 'Join millions worldwide in peaceful demonstrations demanding justice and freedom for Palestine. Organized in over 50 cities.',
      date: '2024-03-15',
      time: '14:00 - 18:00',
      location: 'Worldwide',
      type: 'demo',
      attendees: 50000,
      image: '/assets/img/placeholder.jpg',
      link: '#'
    },
    {
      id: 2,
      title: 'Palestine Discord Community Meetup',
      description: 'Connect with activists, share resources, and coordinate actions in our global Discord server. Voice channels and text discussions.',
      date: '2024-03-18',
      time: '19:00 - 21:00',
      location: 'Discord',
      type: 'discord',
      attendees: 250,
      image: '/assets/img/placeholder.jpg',
      link: '#',
      platform: 'Discord'
    },
    {
      id: 3,
      title: 'Reddit r/Palestine AMA Session',
      description: 'Live Q&A with Palestinian activists and human rights experts. Share your questions and learn about current situation.',
      date: '2024-03-22',
      time: '20:00 - 22:00',
      location: 'Reddit',
      type: 'reddit',
      attendees: 1000,
      image: '/assets/img/placeholder.jpg',
      link: '#',
      platform: 'Reddit'
    },
    {
      id: 4,
      title: 'Emergency Gaza Relief Fundraiser',
      description: 'Urgent fundraising event to support medical supplies, food, and shelter for families in Gaza. Every donation counts.',
      date: '2024-03-25',
      time: '18:00 - 22:00',
      location: 'Online',
      type: 'fundraiser',
      attendees: 500,
      image: '/assets/img/placeholder.jpg',
      link: '#'
    },
    {
      id: 5,
      title: 'Palestinian Cultural Solidarity Night',
      description: 'Celebrate Palestinian culture through music, poetry, and art. Featuring local Palestinian artists and speakers.',
      date: '2024-03-28',
      time: '19:00 - 23:00',
      location: 'Berlin, Germany',
      type: 'solidarity',
      attendees: 300,
      image: '/assets/img/placeholder.jpg',
      link: '#'
    },
    {
      id: 6,
      title: 'Online Palestine Education Workshop',
      description: 'Learn about Palestinian history, current events, and how to be an effective ally. Interactive sessions with experts.',
      date: '2024-04-02',
      time: '15:00 - 17:00',
      location: 'Zoom',
      type: 'online',
      attendees: 150,
      image: '/assets/img/placeholder.jpg',
      link: '#',
      platform: 'Zoom'
    },
    {
      id: 7,
      title: 'Student Palestine Solidarity Rally',
      description: 'University students organizing peaceful protests and educational events on campus. Join the student movement.',
      date: '2024-04-05',
      time: '12:00 - 16:00',
      location: 'Campus Worldwide',
      type: 'demo',
      attendees: 2000,
      image: '/assets/img/placeholder.jpg',
      link: '#'
    },
    {
      id: 8,
      title: 'Palestine Discord Strategy Session',
      description: 'Weekly planning meeting for coordinated actions, resource sharing, and community building in our Discord server.',
      date: '2024-04-08',
      time: '18:00 - 19:30',
      location: 'Discord',
      type: 'discord',
      attendees: 75,
      image: '/assets/img/placeholder.jpg',
      link: '#',
      platform: 'Discord'
    }
  ];

  const eventTypes = [
    { value: 'all', label: 'All Events' },
    { value: 'demo', label: 'Demonstrations' },
    { value: 'discord', label: 'Discord Events' },
    { value: 'reddit', label: 'Reddit Events' },
    { value: 'solidarity', label: 'Solidarity Events' },
    { value: 'online', label: 'Online Events' },
    { value: 'fundraiser', label: 'Fundraisers' }
  ];

  const filteredEvents = selectedType === 'all' 
    ? events 
    : events.filter(event => event.type === selectedType);

  return (
    <div className={styles.events}>
      <div className={styles.container}>
        {/* Hero Section */}
        <div className={styles.hero}>
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>Palestine Solidarity Events</h1>
            <p className={styles.heroSubtitle}>
              Join demonstrations, Discord communities, Reddit discussions, and solidarity events worldwide. Stand with Palestine.
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className={styles.filtersContainer}>
          <div className={styles.filterGroup}>
            <Filter size={16} />
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className={styles.filterSelect}
            >
              {eventTypes.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Events Grid */}
        <div className={styles.eventsGrid}>
          {filteredEvents.map((event) => (
            <div key={event.id} className={styles.eventCard}>
              <div className={styles.eventImage}>
                <img src={event.image} alt={event.title} />
                <div className={styles.eventType}>
                  {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
                </div>
              </div>
              
              <div className={styles.eventContent}>
                <h3 className={styles.eventTitle}>{event.title}</h3>
                <p className={styles.eventDescription}>{event.description}</p>
                
                <div className={styles.eventMeta}>
                  <div className={styles.metaItem}>
                    <Calendar size={16} />
                    <span>{new Date(event.date).toLocaleDateString()}</span>
                  </div>
                  <div className={styles.metaItem}>
                    <Clock size={16} />
                    <span>{event.time}</span>
                  </div>
                  <div className={styles.metaItem}>
                    <MapPin size={16} />
                    <span>{event.location}</span>
                  </div>
                  <div className={styles.metaItem}>
                    <Users size={16} />
                    <span>{event.attendees} attendees</span>
                  </div>
                  {event.platform && (
                    <div className={styles.metaItem}>
                      <span className={styles.platformBadge}>{event.platform}</span>
                    </div>
                  )}
                </div>
                
                <div className={styles.eventActions}>
                  <a href={event.link} className={styles.registerButton}>
                    Register Now
                    <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Events */}
        {filteredEvents.length === 0 && (
          <div className={styles.noEvents}>
            <div className={styles.noEventsIcon}>
              <Calendar size={48} />
            </div>
            <h3>No events found</h3>
            <p>No events match your current filter. Try selecting a different category.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Events;
