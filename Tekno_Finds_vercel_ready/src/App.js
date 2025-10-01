import React from 'react';
import { Helmet } from 'react-helmet';

const affiliateTag = "yourtag-20"; // Replace with your Amazon Associates tag

const sampleProducts = [
  {
    id: 1,
    title: "Wireless Headphones",
    description: "High quality wireless headphones with noise cancellation.",
    image: "https://via.placeholder.com/200",
    link: `https://www.amazon.com/dp/B08N5WRWNW?tag=${affiliateTag}`
  },
  {
    id: 2,
    title: "Smartwatch",
    description: "Track fitness, health, and notifications on the go.",
    image: "https://via.placeholder.com/200",
    link: `https://www.amazon.com/dp/B07YFGTL5X?tag=${affiliateTag}`
  }
];

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Helmet>
        <title>Tekno Finds – Amazon Deals</title>
      </Helmet>
      <header className="bg-gradient-to-r from-orange-400 to-pink-500 text-white p-4 font-bold text-xl">
        Tekno Finds
      </header>
      <main className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sampleProducts.map(product => (
          <div key={product.id} className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition">
            <img src={product.image} alt={product.title} className="rounded-md mb-3" />
            <h2 className="font-semibold text-lg">{product.title}</h2>
            <p className="text-gray-600 text-sm mb-2">{product.description}</p>
            <a href={product.link} target="_blank" rel="noopener noreferrer" className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-md inline-block mt-2">
              View on Amazon
            </a>
          </div>
        ))}
      </main>
      <footer className="bg-gray-800 text-gray-300 text-center p-4 mt-6">
        © {new Date().getFullYear()} Tekno Finds. All Rights Reserved.
      </footer>
    </div>
  );
}

export default App;