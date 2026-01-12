import Link from 'next/link';

export const metadata = {
  title: 'About Us | Leaf & Co',
  description: 'Learn about Leaf & Co - Australia\'s trusted online plant store. Our mission, values, and commitment to bringing nature into your home.',
};

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-br from-green-50 to-emerald-50 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Growing Green Dreams
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We&apos;re passionate about making plant parenthood accessible, enjoyable, and successful for everyone.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-gray-600 mb-4">
                Leaf & Co started from a simple observation: buying plants online in Australia was often a gamble. Plants would arrive stressed, without proper care instructions, and customer service was an afterthought.
              </p>
              <p className="text-gray-600 mb-4">
                We believed it could be better. We set out to create an online plant store that treats every plant—and every customer—with care. From the moment a plant leaves our nursery to the day it arrives at your door, we ensure it&apos;s handled with expertise.
              </p>
              <p className="text-gray-600">
                Today, we&apos;re proud to be helping Australians bring nature into their homes, one plant at a time.
              </p>
            </div>
            <div className="bg-gradient-to-br from-green-100 to-green-200 rounded-2xl aspect-square flex items-center justify-center">
              <svg className="w-32 h-32 text-green-300" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">What We Stand For</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Quality First</h3>
              <p className="text-gray-600">
                Every plant is carefully selected and inspected before shipping. We only send plants we&apos;d be proud to keep ourselves.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Education</h3>
              <p className="text-gray-600">
                Every plant comes with detailed care guides. We want you to succeed, not just buy. Our blog and resources help you grow.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Sustainability</h3>
              <p className="text-gray-600">
                We use recyclable packaging, work with local growers where possible, and are committed to reducing our environmental footprint.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Promise */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Our Promise to You</h2>
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center flex-shrink-0 font-semibold">1</div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Healthy Plants, Guaranteed</h3>
                <p className="text-gray-600">If your plant arrives damaged or doesn&apos;t thrive in the first 30 days, we&apos;ll replace it free of charge.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center flex-shrink-0 font-semibold">2</div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Expert Packaging</h3>
                <p className="text-gray-600">Every plant is carefully wrapped and secured for transit. We&apos;ve perfected our packaging to ensure safe arrival.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center flex-shrink-0 font-semibold">3</div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Real Support</h3>
                <p className="text-gray-600">Have questions? Our team of plant enthusiasts is here to help via email. We respond to every message personally.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center flex-shrink-0 font-semibold">4</div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Transparent Pricing</h3>
                <p className="text-gray-600">No hidden fees. Flat-rate shipping of $14.95, or free when you spend over $100. What you see is what you pay.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Shipping Info */}
      <section className="py-16 bg-green-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Where We Deliver</h2>
          <p className="text-green-200 mb-8 max-w-2xl mx-auto">
            We deliver to most of Australia, with special care taken to ensure your plants arrive healthy regardless of distance.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
            {['NSW', 'VIC', 'QLD', 'SA', 'ACT'].map(state => (
              <div key={state} className="bg-green-700 rounded-lg py-3 px-4">
                <span className="font-semibold">{state}</span>
              </div>
            ))}
          </div>
          <p className="text-sm text-green-300">
            Due to biosecurity restrictions, we&apos;re unable to ship live plants to WA, NT, or TAS at this time.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Ready to Start Your Plant Journey?</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Browse our collection of carefully curated plants, from beginner-friendly favourites to rare collector specimens.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/products"
              className="inline-flex items-center justify-center px-8 py-4 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors"
            >
              Shop All Plants
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-green-600 text-green-600 font-semibold rounded-lg hover:bg-green-50 transition-colors"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
