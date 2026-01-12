import Link from 'next/link';
import { getCareGuideBySlug, careGuides } from '@/data/products';
import { notFound } from 'next/navigation';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return careGuides.map((guide) => ({
    slug: guide.slug,
  }));
}

export default async function CareGuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = getCareGuideBySlug(slug);

  if (!guide) {
    notFound();
  }

  return (
    <div className="bg-white min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex text-sm text-gray-500">
            <Link href="/" className="hover:text-green-600">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/care-guides" className="hover:text-green-600">Care Guides</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">{guide.title}</span>
          </nav>
        </div>
      </div>

      {/* Hero */}
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{guide.title}</h1>
          <p className="text-lg text-gray-600">{guide.excerpt}</p>
        </div>
      </div>

      {/* Content */}
      <article className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-green prose-lg max-w-none">
            {guide.content.split('\n').map((line, index) => {
              if (line.startsWith('# ')) {
                return <h1 key={index} className="text-3xl font-bold text-gray-900 mt-8 mb-4">{line.replace('# ', '')}</h1>;
              }
              if (line.startsWith('## ')) {
                return <h2 key={index} className="text-2xl font-bold text-gray-900 mt-8 mb-4">{line.replace('## ', '')}</h2>;
              }
              if (line.startsWith('### ')) {
                return <h3 key={index} className="text-xl font-semibold text-gray-900 mt-6 mb-3">{line.replace('### ', '')}</h3>;
              }
              if (line.startsWith('- ')) {
                return <li key={index} className="text-gray-600 ml-4">{line.replace('- ', '')}</li>;
              }
              if (line.startsWith('**') && line.endsWith('**')) {
                return <p key={index} className="font-semibold text-gray-900 mt-4">{line.replace(/\*\*/g, '')}</p>;
              }
              if (line.trim() === '') {
                return <br key={index} />;
              }
              return <p key={index} className="text-gray-600 mb-4">{line}</p>;
            })}
          </div>
        </div>
      </article>

      {/* Related Guides */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">More Care Guides</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {careGuides.filter(g => g.id !== guide.id).slice(0, 2).map((g) => (
              <Link
                key={g.id}
                href={`/care-guides/${g.slug}`}
                className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow"
              >
                <h3 className="font-semibold text-gray-900 mb-2 hover:text-green-600">{g.title}</h3>
                <p className="text-sm text-gray-600">{g.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Ready to Add to Your Collection?</h2>
          <p className="text-gray-600 mb-6">
            Every plant from Leaf & Co comes with a detailed care card to help you succeed.
          </p>
          <Link
            href="/products"
            className="inline-flex items-center justify-center px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors"
          >
            Shop Plants
          </Link>
        </div>
      </section>
    </div>
  );
}
