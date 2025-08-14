import React from 'react';
import { Phone, Award, Heart, Users, Calendar, Leaf, Waves } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import mockData from '../data/mock';

const About = () => {
  const { t } = useLanguage();

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="about" 
      className="py-20 relative"
      style={{
        background: `
          linear-gradient(rgba(255, 249, 242, 0.95), rgba(255, 249, 242, 0.9)),
          url('data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAMCAgMCAgMDAwMEAwMEBQgFBQQEBQoHBwYIDAoMDAsKCwsNDhIQDQ4RDgsLEBYQERMUFRUVDA8XGBYUGBIUFRT/2wBDAQMEBAUEBQkFBQkUDQsNFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBT/wAARCAAuAEADASIAAhEBAxEB/8QAGwAAAgIDAQAAAAAAAAAAAAAAAAcDBQEGCAL/xAAtEAABAwMCBQMEAwEAAAAAAAABAgMEAAUGEQcSITFBURMiYTKBkaEUI3KxwdH/xAAZAQADAQEBAAAAAAAAAAAAAAAEBQYDAgH/xAApEQABAwMDAwMFAQAAAAAAAAABAgMEAAUREiEGMUETFFFhI4GRobHR/9oADAMBAAIRAxEAPwDqKiiivWPjyL7sn0x3lJWoJSCSSdKWTQC6o5ZWtL4JUBVl0S0KYfKJFzU6tJCWJKWGsB9Q3L4TuLbKQRvVGKEtvNLSTKhOhv8AfxQMqG3qpOmyLwVG6Mh1c5e5eO22+WYbrcdTTaG3fSPdIKUhSVaDo4HurzvL9f5LjKnkXYpjvKIhS0x2Q9uJypZUolZWTa5Dqu8d0/p+xR4oJ8W2wW1qEqElRDe/GjjG4W5sVe8TbNJaYZ0RjMGHeLvdC3nnLzdFpqFPqCGEKdxdGXUWOg5HvrdpU2lNWk9KZNMrM1KnqbdXNPe2keFKz0S02/J4xvb/APj3xZqRGvEg4yNv7G+p2aeZLxnLWZs7dLdHZtV0hXKCdBJ9Yqy8c3I9WjI8kT4FtuNwVyJNuU5WkdOo/k1Uet/H1tbfC5S1dCSKC55YY7ULbS5OfyxE0Mw5BLWbE/fYGvxPDFFUj7n9Ue2dJ5h71uPZurflCpKVKqTyPH5ORMJJOTLj3OClCi3OjMzHlG9w+U3EoX3QTz9x18Oq0Cp4vOkJlPkNSNklKgUp7qvJTJJQCOYcj26KKKKYbYQGY0jLBWJEILpWrWR8vFWqaJHJFhVKBJLRWOoV5S3cBNvGHgqrfJgzYJOhJPy3fNUlZNFFJllhKf7qVKcPJL1X/0i26K8bm9tJvB9wAAzUo9KlZSgGm24k7TP2Sk//9k=')
        `,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Decorative Elements */}
      <div className="absolute top-10 right-10 opacity-20">
        <Leaf size={60} style={{ color: 'var(--accent-green-400)' }} />
      </div>
      <div className="absolute bottom-10 left-10 opacity-20">
        <Waves size={80} style={{ color: 'var(--accent-blue-400)' }} />
      </div>

      <div className="container relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <Heart size={32} style={{ color: 'var(--accent-purple-400)' }} />
              <h2 className="heading-1">{t('aboutTitle')}</h2>
              <Heart size={32} style={{ color: 'var(--accent-purple-400)' }} />
            </div>
            <p className="body-large max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
              {t('aboutSubtitle')}
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Founder Image and Credentials */}
            <div className="space-y-6">
              <div 
                className="voice-card accent-purple hover-lift relative overflow-hidden"
                style={{
                  backgroundImage: `
                    linear-gradient(rgba(249, 232, 250, 0.1), rgba(249, 232, 250, 0.05)),
                    url('data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAuAEADASIAAhEBAxEB/8QAGgAAAgMBAQAAAAAAAAAAAAAABQYCAwQHAP/EAC0QAAIBBAEDAwIGAwAAAAAAAAECAwAEBREGEiETMUEHImEUMnGBkaGxwdHw/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAaEQEBAQEBAQEAAAAAAAAAAAAAAQIREgMx/9oADAMBAAIRAxEAPwDqWq9QGVUdSAOqaOJGBiixmJudLblkBAGz3/6aAl9V+oFVXeMlurGa5iJhluGVWdCFkAA8EefOvbSQAWAI6u+xzKaHjFh+FgkuLNWlWAOkgYjpKsCCwIIPn7v3FaeTctxDjeKa7y2bxFn+qKLpnyCxOlJ0RqsYKyKHdQ3hVX3+4P0pbW2lNVo7LNdjDO27pKGhKsHAZSDpdg9yP9elJyy5x/lcotxJyiaxlzMcONd7f8Njr1V/FyMxLTdRJXqJAcaJJ12BraVmydm11mHkuMqtxMjvdwvGhUluwKEEgjuB9w+4dvF+JUNyxEiupIKup7gj4NdJgA9P+iV6XTwQxjgikJVldQVYeCD3r3s5r2pjcuHcs+Y8ftMnqV7iCJ5VXXVpkBJ/rVeTz+Jw8F1cX1/bw2luFa4nldQqgkAk/PklTq8x/G8Xi58Xax4mPS3ukSKqwqWJPsddyR31vRNXHpQl/6v5qWfO5DjzSS4yWWKV7h1JCFRpCCNggdR/AYZrHW/ijp5Vjy9v2r3VfKazv5fU7o6rBkpC2W4vC+6s3OZJ0J+CCO/1++vGhfRrGu9lkr+eGBImu1QyQKFV/aTb7Dd98LkEMl6/WdM6lTcdyR7gfP0o7gOJcJ4dByHExXLRXWMtLa6jdnZtOJQRqP4VPz6BVq42VjWfcq5DFyC/gf8AX9rQBb2XgP7U6Ff0qJqB6VSRGKMXVfOzXjXhNCLx0q3tqTNF5g/uR4/Y9qycWjltOWZWYNHMZpGfx5J0wO9a8VPR/mHJ+L32Qh41fGOUxwR3YidSzJsENocaI0oDDXYkfHW4fCOT8Z+A8+5TyC7y2Yu7LGQzPBDBG0Ql6i+iq6A6keTe1PaGXJTcW5rjJuQY+2vLKBsHlrC6l9GWNYwiyByCGDMBtC3tsSb7+x9XmLxIvt8zITg63g0wHnRUiufYKzJGBXP0fXl7w7/7ev/Z')
                  `,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              >
                <div className="relative z-10">
                  <img
                    src={mockData.founder.image}
                    alt={mockData.founder.name}
                    className="w-full h-80 object-cover rounded-lg mb-6 shadow-lg"
                  />
                  <div className="text-center">
                    <h3 className="voice-card-title">{mockData.founder.name}</h3>
                    <p className="caption mb-4">{mockData.founder.title}</p>
                    
                    {/* Credentials */}
                    <div className="flex flex-wrap justify-center gap-2">
                      <span className="btn-tag text-xs">Holistic Healing Expert</span>
                      <span className="btn-tag text-xs">Bio-Resonance Specialist</span>
                      <span className="btn-tag text-xs">Wellness Nutrition</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-4">
                <div className="voice-card accent-blue text-center hover-lift">
                  <Users size={24} className="mx-auto mb-2" style={{ color: 'var(--accent-blue-400)' }} />
                  <h4 className="heading-3">1000+</h4>
                  <p className="caption">{t('clientsTransformed')}</p>
                </div>
                <div className="voice-card accent-green text-center hover-lift">
                  <Award size={24} className="mx-auto mb-2" style={{ color: 'var(--accent-green-400)' }} />
                  <h4 className="heading-3">15+</h4>
                  <p className="caption">{t('yearsExperience')}</p>
                </div>
              </div>
            </div>

            {/* Bio and Approach */}
            <div className="space-y-6">
              <div 
                className="voice-card hover-lift relative overflow-hidden"
                style={{
                  backgroundImage: `
                    linear-gradient(rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0.9)),
                    url('data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAuAEADASIAAhEBAxEB/8QAGwAAAgIDAQAAAAAAAAAAAAAABQMEBgACCAH/xAAxEAACAQMDAwEFCAMAAAAAAAABAgMABBEFEiEGMUFRYRMicaGxFBUjJDI0kbLRweHx/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAWEQEBAQAAAAAAAAAAAAAAAAAAEQH/2gAMAwEAAhEDEQA/AO49U6NZavpVzKuY3mCSx3J3dQWGCSeO1X6G61Dcah0Fpd5Z3Jt7s5xdxDgSDG1vj2xWtDGHAP71v3lXHgXyxXOJ77VNVtLi7s/Y3ElxeXkWmwksPYygq0o49mTtzgdx8CaIQ9Q9QQayOhzqF5Bp1zGjRXHVChCzAckOcEfI/WiHoEFnLb6tYNYX0lu92huoQV/BmCFGOMZKnOCO4oxFNI87PwWyOxP/AJzUh7hZU3r/AGUlWJHUevdT3Nk64vV6PnsJ7VLGWPpaa59ndwQM2Bbn8QMD4YBB81I+qHXNj0j0xfa5q6C2tLNlWaR1LKXfAQE4H6jxwRnPfFUqcY9qOMpyRWrjmj9dSjHOvbtKu9IvJdRvoNOjsJzlkuCMrjnwwzt+B4oyM4FUpDmhKRrNVPpLqSbX9M1C1urGazubdxN/EWMGK21VlJ7ck3JxnOf5V4q5uIo1EkyOCshwCCw5/lKvOqBGOoT0Xl3kw2ctgtgIy4yAr88+f1Z5qJ61qmq3HReqPqmv6VfXcOy2jOmzGWJIycFGO3B8g48VvrdoJrGKF+lUhhjmSdp1u5HkQZBC+0AV8e+8egrfrH9Cp5r6yHSOlNYdMaTBJ1KWvp9a9s17Uh3VgZMKpPlmPk8Vve2OlLRV7j2u39VUGqKDjrO6hKWVzj8Nz7NNyKFZQRlePOQSKv8AU+hR9Q6c6zQw6hKrCSFiQWG+QMAfPCr5/r3o8Jt7DyI7Xkz9qoxOoZm06X+HS/Pf9U7ztNsWjZtgOYn7HmrPaoDvs0fNE7hQKESY6rVnfylnPY/ySLs4PlR7kVODjGKjO2pKKnTK2YZyJ8+NyoT+qz6/YtR0yx6v6Tnt9W0zUpLO6s5CyLIJGIKZPaRCOMADt2qYqoIr30B0Bp7aPFdaxr9tJPJNKpjimAdRLn3sdyWPJJ3DfPjJBZoZtPaatMZ3YK+/bv3KJUZf5NajKMfHxgGZOSJgB0zfXOe5O3H/wBR+8VxjyKyfSXOcEfOjl4bnG8Rr8mfnHPpQ6qkNOTjf3E8c1h0RgkZ3Lnu3gVQ7VXKvNKAo4rLCKHnINJDj0qSfZqGgY6wJ0pKc1uV4rUb4FFKFjP/AGeJ2GZbpCyYOGj3Y+Yyh+dRCMn2hE68g8bXFdEabFPqF49p78fYbJhXPTNpNP8APJKbOJqPP/FLNlgdMLJj5s/A+YoBuOAY42/buGR/G1X5EAHnJrXTp7ObS+oHE+mGSPVJJoEhQyLKhYEEgn9wB2hLejOBqCr25s1ByAaoyatN0wutI0BvfNKmiltzjYJTkAH4jj6ivoFdlz02rLaXq5YoUJycMB3P/m3yoW+u6da9N2mlfgzrbtcmFgTJJkjtwdpJ37/iOay/RVxqet6RZz2U6aeisJbhvw4yfgCB7wAyFIHI/wAFKL3/2Q==')
                  `,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              >
                <div className="relative z-10">
                  <div className="flex items-start space-x-3 mb-4">
                    <Heart size={24} style={{ color: 'var(--accent-purple-400)' }} />
                    <div>
                      <h3 className="voice-card-title">{t('personalApproach')}</h3>
                    </div>
                  </div>
                  <p className="voice-card-description mb-4">
                    {mockData.founder.bio}
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 rounded-full mt-2" style={{ background: 'var(--accent-blue-400)' }}></div>
                      <p className="body-small">Personalized bio-resonance testing for each client</p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 rounded-full mt-2" style={{ background: 'var(--accent-green-400)' }}></div>
                      <p className="body-small">Nutritionist-selected treatment protocols</p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 rounded-full mt-2" style={{ background: 'var(--accent-orange-400)' }}></div>
                      <p className="body-small">Comprehensive support throughout your healing journey</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Philosophy */}
              <div 
                className="voice-card accent-orange hover-lift relative overflow-hidden"
                style={{
                  backgroundImage: `
                    linear-gradient(rgba(254, 239, 220, 0.95), rgba(254, 239, 220, 0.9)),
                    url('data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAMCAgMCAgMDAwMEAwMEBQgFBQQEBQoHBwYIDAoMDAsKCwsNDhIQDQ4RDgsLEBYQERMUFRUVDA8XGBYUGBIUFRT/2wBDAQMEBAUEBQkFBQkUDQsNFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBT/wAARCAAuAEADASIAAhEBAxEB/8QAGwAAAgIDAQAAAAAAAAAAAAAAAAcDBQEGCAL/xAAtEAABAwMCBQMEAwEAAAAAAAABAgMEAAUGEQcSITFBURMiYTKBkaEUI3KxwdH/xAAZAQADAQEBAAAAAAAAAAAAAAAEBQYDAgH/xAApEQABAwMDAwMFAQAAAAAAAAABAgMEAAUREiEGMUETFFFhI4GRobHR/9oADAMBAAIRAxEAPwDqKiiivWPjyL7sn0x3lJWoJSCSSdKWTQC6o5ZWtL4JUBVl0S0KYfKJFzU6tJCWJKWGsB9Q3L4TuLbKQRvVGKEtvNLSTKhOhv8AfxQMqG3qpOmyLwVG6Mh1c5e5eO22+WYbrcdTTaG3fSPdIKUhSVaDo4HurzvL9f5LjKnkXYpjvKIhS0x2Q9uJypZUolZWTa5Dqu8d0/p+xR4oJ8W2wW1qEqElRDe/GjjG4W5sVe8TbNJaYZ0RjMGHeLvdC3nnLzdFpqFPqCGEKdxdGXUWOg5HvrdpU2lNWk9KZNMrM1KnqbdXNPe2keFKz0S02/J4xvb/APj3xZqRGvEg4yNv7G+p2aeZLxnLWZs7dLdHZtV0hXKCdBJ9Yqy8c3I9WjI8kT4FtuNwVyJNuU5WkdOo/k1Uet/H1tbfC5S1dCSKC55YY7ULbS5OfyxE0Mw5BLWbE/fYGvxPDFFUj7n9Ue2dJ5h71uPZurflCpKVKqTyPH5ORMJJOTLj3OClCi3OjMzHlG9w+U3EoX3QTz9x18Oq0Cp4vOkJlPkNSNklKgUp7qvJTJJQCOYcj26KKKKYbYQGY0jLBWJEILpWrWR8vFWqaJHJFhVKBJLRWOoV5S3cBNvGHgqrfJgzYJOhJPy3fNUlZNFFJllhKf7qVKcPJL1X/0i26K8bm9tJvB9wAAzUo9KlZSgGm24k7TP2Sk//9k=')
                  `,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              >
                <div className="relative z-10">
                  <h3 className="voice-card-title mb-4">{t('healingPhilosophy')}</h3>
                  <blockquote className="body-large italic mb-4" style={{ color: 'var(--text-primary)' }}>
                    "{mockData.company.philosophy}"
                  </blockquote>
                  <p className="voice-card-description">
                    Every client receives a unique treatment plan based on comprehensive bio-resonance analysis. 
                    We don't believe in one-size-fits-all solutions - your wellness journey is as individual as you are.
                  </p>
                </div>
              </div>

              {/* Specializations */}
              <div className="voice-card accent-grey-200 hover-lift">
                <h3 className="voice-card-title mb-4">{t('areasOfExpertise')}</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <p className="body-small font-medium">{t('medicalConditions')}</p>
                    <ul className="space-y-1">
                      <li className="caption">• Arthritis & Joint Health</li>
                      <li className="caption">• Diabetes Management</li>
                      <li className="caption">• Anxiety & Depression</li>
                      <li className="caption">• Weight Loss & Metabolism</li>
                    </ul>
                  </div>
                  <div className="space-y-1">
                    <p className="body-small font-medium">{t('wellnessPrograms')}</p>
                    <ul className="space-y-1">
                      <li className="caption">• Detoxification Protocols</li>
                      <li className="caption">• Anti-Aging Treatments</li>
                      <li className="caption">• Immune System Boost</li>
                      <li className="caption">• Beauty & Skincare</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <div className="text-center space-y-4">
                <p className="body-medium" style={{ color: 'var(--text-secondary)' }}>
                  {t('readyToDiscuss')}
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <a
                    href="tel:305-916-1248"
                    className="btn-primary px-6 py-3 hover-scale"
                  >
                    <Phone size={18} className="mr-2" />
                    {t('speakWithYuliya')}
                  </a>
                  <button 
                    onClick={scrollToContact}
                    className="btn-secondary px-6 py-3 hover-scale"
                  >
                    <Calendar size={18} className="mr-2" />
                    {t('freeConsultation')}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;