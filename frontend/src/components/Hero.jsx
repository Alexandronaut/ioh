import React from 'react';
import { Phone, Calendar, MapPin, Award, Waves, Sun } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Hero = () => {
  const { t } = useLanguage();

  const scrollToPrograms = () => {
    const element = document.getElementById('programs');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="home" 
      className="hero-section relative overflow-hidden"
      style={{
        backgroundImage: `
          linear-gradient(rgba(252, 202, 199, 0.85), rgba(253, 215, 197, 0.75)),
          url('data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAMCAgMCAgMDAwMEAwMEBQgFBQQEBQoHBwYIDAoMDAsKCwsNDhIQDQ4RDgsLEBYQERMUFRUVDA8XGBYUGBIUFRT/2wBDAQMEBAUEBQkFBQkUDQsNFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBT/wAARCAAbADADASIAAhEBAxEB/8QAGwAAAgIDAQAAAAAAAAAAAAAAAAcDBQEGCAL/xAAtEAABAwMCBQMEAwEAAAAAAAABAgMEAAUGEQcSITFBURMiYTKBkaEUI3KxwdH/xAAZAQADAQEBAAAAAAAAAAAAAAAEBQYDAgH/xAApEQABAwMDAwMFAQAAAAAAAAABAgMEAAUREiEGMUETFFFhI4GRobHR/9oADAMBAAIRAxEAPwDvKiiivWPjyL7sn0x3lJWoJSCSSdKWTQC6o5ZWtL4JUBVl0S0KYfKJFzU6tJCWJKWGsB9Q3L4TuLbKQRvVGKEtvNLSTKhOhv8AfxQMqG3qpOmyLwVG6Mh1c5e5eO22+WYbrcdTTaG3fSPdIKUhSVaDo4HurzvL9f5LjKnkXYpjvKIhS0x2Q9uJypZUolZWTa5Dqu8d0/p+xR4oJ8W2wW1qEqElRDe/GjjG4W5sVe8TbNJaYZ0RjMGHeLvdC3nnLzdFpqFPqCGEKdxdGXUWOg5HvrdpU2lNWk9KZNMrM1KnqbdXNPe2keFKz0S02/J4xvb/APj3xZqRGvEg4yNv7G+p2aeZLxnLWZs7dLdHZtV0hXKCdBJ9Yqy8c3I9WjI8kT4FtuNwVyJNuU5WkdOo/k1Uet/H1tbfC5S1dCSKC55YY7ULbS5OfyxE0Mw5BLWbE/fYGvxPDFFUj7n9Ue2dJ5h71uPZurflCpKVKqTyPH5ORMJJOTLj3OClCi3OjMzHlG9w+U3EoX3QTz9x18Oq0Cp4vOkJlPkNSNklKgUp7qvJTJJQCOYcj26KKKKYbYQGY0jLBWJEILpWrWR8vFWqaJHJFhVKBJLRWOoV5S3cBNvGHgqrfJgzYJOhJPy3fNUlZNFFJllhKf7qVKcPJL1X/0i26K8bm9tJvB9wAAzUo9KlZSgGm24k7TP2Sk//9k=')
        `,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Floating Island Elements */}
      <div className="absolute top-20 left-10 opacity-20">
        <Waves size={80} style={{ color: 'var(--accent-blue-400)' }} />
      </div>
      <div className="absolute bottom-20 right-10 opacity-20">
        <Sun size={60} style={{ color: 'var(--accent-orange-400)' }} />
      </div>

      {/* Tropical Islands Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 rounded-full opacity-10"
             style={{ background: 'var(--accent-green-200)' }}></div>
        <div className="absolute bottom-1/3 right-1/4 w-24 h-24 rounded-full opacity-10"
             style={{ background: 'var(--accent-blue-200)' }}></div>
      </div>

      <div className="hero-content relative z-10">
        {/* Announcement Badge */}
        <div className="hero-announcement">
          <Award size={14} />
          <span>{t('badge')}</span>
        </div>

        {/* Main Headline */}
        <h1 className="heading-hero mb-6">
          {t('headline')}
        </h1>
        
        {/* Subtitle */}
        <p className="hero-subtitle body-large mb-8" style={{ color: 'var(--text-secondary)' }}>
          {t('subtitle')}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
          <a
            href="tel:305-916-1248"
            className="btn-primary text-lg px-8 py-4 w-full sm:w-auto hover-scale"
          >
            <Phone size={18} className="mr-2" />
            {t('callNowBtn')}
          </a>
          
          <button 
            onClick={scrollToPrograms}
            className="btn-secondary w-full sm:w-auto px-6 py-4 hover-scale"
          >
            <Calendar size={18} className="mr-2" />
            {t('viewPrograms')}
          </button>
        </div>

        {/* Secondary CTA */}
        <button 
          onClick={scrollToContact}
          className="btn-tag mb-12 hover-scale"
        >
          {t('consultation')}
        </button>

        {/* Key Features Grid with REAL Images */}
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {/* Card 1 - Oceanview Accommodations */}
            <div className="voice-card accent-blue hover-lift relative overflow-hidden">
              <div 
                className="absolute inset-0 opacity-30"
                style={{
                  backgroundImage: `url('data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAuAEADASIAAhEBAxEB/8QAGgAAAgMBAQAAAAAAAAAAAAAABQYCAwQHAP/EAC0QAAIBBAEDAwIGAwAAAAAAAAECAwAEBREGEiETMUEHImEUMnGBkaGxwdHw/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAaEQEBAQEBAQEAAAAAAAAAAAAAAQIREgMx/9oADAMBAAIRAxEAPwDqWq9QGVUdSAOqaOJGBiixmJudLblkBAGz3/6aAl9V+oFVXeMlurGa5iJhluGVWdCFkAA8EefOvbSQAWAI6u+xzKaHjFh+FgkuLNWlWAOkgYjpKsCCwIIPn7v3FaeTctxDjeKa7y2bxFn+qKLpnyCxOlJ0RqsYKyKHdQ3hVX3+4P0pbW2lNVo7LNdjDO27pKGhKsHAZSDpdg9yP9elJyy5x/lcotxJyiaxlzMcONd7f8Njr1V/FyMxLTdRJXqJAcaJJ12BraVmydm11mHkuMqtxMjvdwvGhUluwKEEgjuB9w+4dvF+JUNyxEiupIKup7gj4NdJgA9P+iV6XTwQxjgikJVldQVYeCD3r3s5r2pjcuHcs+Y8ftMnqV7iCJ5VXXVpkBJ/rVeTz+Jw8F1cX1/bw2luFa4nldQqgkAk/PklTq8x/G8Xi58Xax4mPS3ukSKqwqWJPsddyR31vRNXHpQl/6v5qWfO5DjzSS4yWWKV7h1JCFRpCCNggdR/AYZrHW/ijp5Vjy9v2r3VfKazv5fU7o6rBkpC2W4vC+6s3OZJ0J+CCO/1++vGhfRrGu9lkr+eGBImu1QyQKFV/aTb7Dd98LkEMl6/WdM6lTcdyR7gfP0o7gOJcJ4dByHExXLRXWMtLa6jdnZtOJQRqP4VPz6BVq42VjWfcq5DFyC/gf8AX9rQBb2XgP7U6Ff0qJqB6VSRGKMXVfOzXjXhNCLx0q3tqTNF5g/uR4/Y9qycWjltOWZWYNHMZpGfx5J0wO9a8VPR/mHJ+L32Qh41fGOUxwR3YidSzJsENocaI0oDDXYkfHW4fCOT8Z+A8+5TyC7y2Yu7LGQzPBDBG0Ql6i+iq6A6keTe1PaGXJTcW5rjJuQY+2vLKBsHlrC6l9GWNYwiyByCGDMBtC3tsSb7+x9XmLxIvt8zITg63g0wHnRUiufYKzJGBXP0fXl7w7/7ev/Z')`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              ></div>
              <div className="relative z-10 text-center">
                <h3 className="voice-card-title mb-3">{t('oceanview')}</h3>
                <p className="voice-card-description">
                  {t('oceanviewDesc')}
                </p>
              </div>
            </div>
            
            {/* Card 2 - Treatments with REAL Treatment Room */}
            <div className="voice-card accent-green hover-lift relative overflow-hidden">
              <div 
                className="absolute inset-0 opacity-30"
                style={{
                  backgroundImage: `url('data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAuAEADASIAAhEBAxEB/8QAGwAAAgIDAQAAAAAAAAAAAAAABQMEBgACCAH/xAAxEAACAQMDAwEFCAMAAAAAAAABAgMABBEFEiEGMUFRYRMicaGxFBUjJDI0kbLRweHx/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAWEQEBAQAAAAAAAAAAAAAAAAAAEQH/2gAMAwEAAhEDEQA/AO49U6NZavpVzKuY3mCSx3J3dQWGCSeO1X6G61Dcah0Fpd5Z3Jt7s5xdxDgSDG1vj2xWtDGHAP71v3lXHgXyxXOJ77VNVtLi7s/Y3ElxeXkWmwksPYygq0o49mTtzgdx8CaIQ9Q9QQayOhzqF5Bp1zGjRXHVChCzAckOcEfI/WiHoEFnLb6tYNYX0lu92huoQV/BmCFGOMZKnOCO4oxFNI87PwWyOxP/AJzUh7hZU3r/AGUlWJHUevdT3Nk64vV6PnsJ7VLGWPpaa59ndwQM2Bbn8QMD4YBB81I+qHXNj0j0xfa5q6C2tLNlWaR1LKXfAQE4H6jxwRnPfFUqcY9qOMpyRWrjmj9dSjHOvbtKu9IvJdRvoNOjsJzlkuCMrjnwwzt+B4oyM4FUpDmhKRrNVPpLqSbX9M1C1urGazubdxN/EWMGK21VlJ7ck3JxnOf5V4q5uIo1EkyOCshwCCw5/lKvOqBGOoT0Xl3kw2ctgtgIy4yAr88+f1Z5qJ61qmq3HReqPqmv6VfXcOy2jOmzGWJIycFGO3B8g48VvrdoJrGKF+lUhhjmSdp1u5HkQZBC+0AV8e+8egrfrH9Cp5r6yHSOlNYdMaTBJ1KWvp9a9s17Uh3VgZMKpPlmPk8Vve2OlLRV7j2u39VUGqKDjrO6hKWVzj8Nz7NNyKFZQRlePOQSKv8AU+hR9Q6c6zQw6hKrCSFiQWG+QMAfPCr5/r3o8Jt7DyI7Xkz9qoxOoZm06X+HS/Pf9U7ztNsWjZtgOYn7HmrPaoDvs0fNE7hQKESY6rVnfylnPY/ySLs4PlR7kVODjGKjO2pKKnTK2YZyJ8+NyoT+qz6/YtR0yx6v6Tnt9W0zUpLO6s5CyLIJGIKZPaRCOMADt2qYqoIr30B0Bp7aPFdaxr9tJPJNKpjimAdRLn3sdyWPJJ3DfPjJBZoZtPaatMZ3YK+/bv3KJUZf5NajKMfHxgGZOSJgB0zfXOe5O3H/wBR+8VxjyKyfSXOcEfOjl4bnG8Rr8mfnHPpQ6qkNOTjf3E8c1h0RgkZ3Lnu3gVQ7VXKvNKAo4rLCKHnINJDj0qSfZqGgY6wJ0pKc1uV4rUb4FFKFjP/AGeJ2GZbpCyYOGj3Y+Yyh+dRCMn2hE68g8bXFdEabFPqF49p78fYbJhXPTNpNP8APJKbOJqPP/FLNlgdMLJj5s/A+YoBuOAY42/buGR/G1X5EAHnJrXTp7ObS+oHE+mGSPVJJoEhQyLKhYEEgn9wB2hLejOBqCr25s1ByAaoyatN0wutI0BvfNKmiltzjYJTkAH4jj6ivoFdlz02rLaXq5YoUJycMB3P/m3yoW+u6da9N2mlfgzrbtcmFgTJJkjtwdpJ37/iOay/RVxqet6RZz2U6aeisJbhvw4yfgCB7wAyFIHI/wAFKL3/2Q==')`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              ></div>
              <div className="relative z-10 text-center">
                <h3 className="voice-card-title mb-3">{t('treatments')}</h3>
                <p className="voice-card-description">
                  {t('treatmentsDesc')}
                </p>
              </div>
            </div>
            
            {/* Card 3 - Meals */}
            <div className="voice-card accent-orange hover-lift relative overflow-hidden">
              <div 
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1515377905703-c4788e51af15?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDN8MHwxfHNlYXJjaHw0fHx3ZWxsbmVzcyUyMHNwYXxlbnwwfHx8fDE3NTUxMzIzMDh8MA&ixlib=rb-4.1.0&q=85')`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              ></div>
              <div className="relative z-10 text-center">
                <h3 className="voice-card-title mb-3">{t('meals')}</h3>
                <p className="voice-card-description">
                  {t('mealsDesc')}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Location Info */}
        <div className="flex items-center justify-center space-x-2 mt-8 text-center">
          <MapPin size={16} style={{ color: 'var(--text-muted)' }} />
          <span className="caption">
            {t('location')}
          </span>
        </div>
      </div>

      {/* Decorative Wave at Bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1200 100" className="w-full h-8 fill-current" style={{ color: 'var(--bg-page)' }}>
          <path d="M0,50 Q300,20 600,50 T1200,50 L1200,100 L0,100 Z" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;