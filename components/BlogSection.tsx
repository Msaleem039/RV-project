import { ArrowRight } from 'lucide-react';
import Badge from './core/Badge';
import Heading from './core/Heading';

export default function BlogSection() {
  const blogPosts = [
    {
      id: 1,
      title: 'Ten Day Campervan Road Trip Around Bali',
      excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do...',
      image: 'https://images.pexels.com/photos/1687845/pexels-photo-1687845.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'Insight',
    },
    {
      id: 2,
      title: '10 Things We\'d Do Differently',
      excerpt: 'Insights from experienced RV sellers on what they wish they knew before selling their first RV.',
      image: 'https://images.pexels.com/photos/2398220/pexels-photo-2398220.jpeg?auto=compress&cs=tinysrgb&w=600',
      author: 'Mike Chen',
      date: 'Dec 12, 2024',
      category: 'TIPS',
      readTime: '7 min read'
    },
    {
      id: 3,
      title: 'RV Market Trends 2024',
      excerpt: 'Understanding the current RV market trends and how AI is revolutionizing the selling process.',
      image: 'https://images.pexels.com/photos/2933243/pexels-photo-2933243.jpeg?auto=compress&cs=tinysrgb&w=600',
      author: 'Jessica Miller',
      date: 'Dec 10, 2024',
      category: 'MARKET',
      readTime: '6 min read'
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto ">
        <div className="flex items-center justify-between mb-12">
          <div>
            <Badge theme="light">
              OUR BLOG
            </Badge>
            <Heading theme="light">
              Latest Blog & Articles
            </Heading>
          </div>
          <button className="text-base hidden md:inline-flex items-center space-x-2 bg-dark-950 text-white px-6 py-3 rounded-lg font-semibold hover:bg-dark-800 transition-colors duration-300">
         VIEW ALL BLOG 
          </button>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <article
              key={post.id}
              className="relative rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 animate-fade-in group bg-transparent"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative h-full min-h-[500px] w-full">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full min-h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="bg-primary-500 text-dark-50 px-5 py-2.5 text-sm   shadow-sm rounded-xl">
                    {post.category}
                  </span>
                </div>
                <div className="absolute left-0 bottom-0 w-full p-6">
                  <h3 className="text-lg font-semibold text-white mb-2  ">
                    {post.title}
                  </h3>
                  <p className="text-white text-base truncate ">
                    {post.excerpt}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="text-center mt-12 md:hidden">
          <button className="inline-flex items-center space-x-2 bg-dark-950 text-white px-6 py-3 rounded-lg font-semibold hover:bg-dark-800 transition-colors duration-300">
            <span>VIEW ALL BLOG</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}