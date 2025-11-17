import React from 'react'

const destinations = [
  {
    name: 'Paris, France',
    region: 'Europe',
    attraction: 'Eiffel Tower',
    why: 'I want to soak in the art, café culture, and iconic architecture — Paris feels like the heart of classic travel romance.'
  },
  {
    name: 'Kyoto, Japan',
    region: 'Asia',
    attraction: 'Fushimi Inari Shrine & Arashiyama Bamboo Grove',
    why: 'Ancient temples, seasonal beauty, and traditional cuisine fascinate me.'
  },
  {
    name: 'Reykjavík / Iceland',
    region: 'Europe (Nordic)',
    attraction: 'Northern Lights & Blue Lagoon',
    why: 'I want to witness the aurora borealis and dramatic volcanic landscapes — nature at its rawest.'
  },
  {
    name: 'Machu Picchu, Peru',
    region: 'South America',
    attraction: 'Machu Picchu Citadel',
    why: 'The history, high-altitude hikes, and Incan engineering draw me to explore this wonder.'
  }
]

export default function App() {
  return (
    <div className="app">
      <header className="hero">
        <h1>My Dream Destinations</h1>
        <p className="tagline">Exploring the world, one dream at a time ✈️</p>
      </header>

      <section className="about card">
        <h2>About My Travel Dreams</h2>
        <p>
          I love discovering new cultures, foods, and landscapes. Travel motivates me to step out of my comfort zone,
          learn new perspectives, and create memories that last a lifetime. I plan trips that mix nature, history,
          and local experiences.
        </p>
      </section>

      <section className="destinations card">
        <h2>Destinations</h2>
        <div className="dest-list">
          {destinations.map((d, i) => (
            <article className="dest" key={i}>
              <h3>{d.name}</h3>
              <p className="meta"><strong>Region:</strong> {d.region} • <strong>Main attraction:</strong> {d.attraction}</p>
              <p className="why">{d.why}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="goals card">
        <h2>Travel Goals</h2>
        <ol>
          <li>Visit all 7 continents (including Antarctica).</li>
          <li>Try local cuisine in at least 20 countries.</li>
          <li>Learn basic phrases in 5 languages to connect with locals.</li>
        </ol>
      </section>

      <footer className="footer">
        <p>Built with ❤️ using React + Vite — prepare your passport!</p>
      </footer>
    </div>
  )
}
