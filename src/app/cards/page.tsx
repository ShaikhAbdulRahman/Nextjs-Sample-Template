'use client';

import { useRouter } from 'next/navigation';

const cards = [
  {
    id: 1,
    title: 'Product Design',
    description: 'Crafting intuitive interfaces that delight users at every interaction.',
    tag: 'Design',
    color: 'bg-blue-100 text-blue-700',
  },
  {
    id: 2,
    title: 'Backend Engineering',
    description: 'Building scalable APIs and services that power modern applications.',
    tag: 'Engineering',
    color: 'bg-green-100 text-green-700',
  },
  {
    id: 3,
    title: 'Data Analytics',
    description: 'Turning raw data into actionable insights with powerful dashboards.',
    tag: 'Analytics',
    color: 'bg-purple-100 text-purple-700',
  },
  {
    id: 4,
    title: 'Cloud Infrastructure',
    description: 'Deploying resilient, auto-scaling systems on modern cloud platforms.',
    tag: 'DevOps',
    color: 'bg-orange-100 text-orange-700',
  },
  {
    id: 5,
    title: 'Mobile Development',
    description: 'Creating fast, native-feeling apps for iOS and Android platforms.',
    tag: 'Mobile',
    color: 'bg-pink-100 text-pink-700',
  },
  {
    id: 6,
    title: 'AI & Machine Learning',
    description: 'Integrating intelligent models to automate and enhance workflows.',
    tag: 'AI',
    color: 'bg-yellow-100 text-yellow-700',
  },
];

const CardsPage = () => {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-12">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-bold text-gray-900">Our Services</h1>
          <p className="mt-3 text-gray-500">Explore what our team builds and delivers.</p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card) => (
            <div
              key={card.id}
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <span
                className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${card.color}`}
              >
                {card.tag}
              </span>
              <h2 className="mt-4 text-lg font-semibold text-gray-800">{card.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-gray-500">{card.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <button
            className="text-sm text-blue-600 hover:underline"
            type="button"
            onClick={() => router.back()}
          >
            ← Back to Home
          </button>
        </div>
      </div>
    </main>
  );
};

export default CardsPage;
