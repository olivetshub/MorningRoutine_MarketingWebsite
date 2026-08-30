import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import BlogCard from '../components/BlogCard';
import blogPosts from '../data/blogPosts';
import useScrollReveal from '../hooks/useScrollReveal';

export default function Blog() {
  useScrollReveal();

  return (
    <div className="min-h-screen bg-paper">
      <Navbar />

      <section className="pt-32 pb-14 sm:pt-40 sm:pb-16">
        <div className="max-w-[1220px] mx-auto px-5 sm:px-8">
          <span className="font-mono text-[11.5px] tracking-[0.08em] uppercase text-ember font-semibold">Journal</span>
          <h1 className="font-display font-bold text-[2.2rem] sm:text-[3rem] leading-[1.08] mt-3 max-w-[640px]">
            Ideas on habits, mornings, and building a routine that actually sticks.
          </h1>
          <p className="text-[15.5px] text-ink-soft leading-relaxed max-w-[520px] mt-5">
            Research-backed articles from the Morning Routine Builder team on the science and design of a better first hour.
          </p>
        </div>
      </section>

      <section className="pb-24">
        <div className="max-w-[1220px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
