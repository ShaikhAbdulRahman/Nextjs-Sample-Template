'use client';

import { useRouter } from 'next/navigation';

const Home = () => {
  const router = useRouter();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50 p-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900">Next.js Template</h1>
        <p className="mt-4 text-lg text-gray-500">
          TypeScript · Tailwind CSS · ESLint · Prettier · Husky
        </p>
        <button
          className="mt-8 rounded-lg bg-blue-600 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-700"
          type="button"
          onClick={() => router.push('/cards')}
        >
          View Cards Page →
        </button>
      </div>
    </main>
  );
};

export default Home;
