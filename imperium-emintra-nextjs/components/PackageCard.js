
export default function PackageCard({ title, price, desc, bullets, popular }) {
  return (
    <div className={`bg-white rounded-xl p-6 shadow ${popular ? 'ring-2 ring-indigo-600' : ''}`}>
      {popular && <div className="bg-indigo-600 text-white text-xs font-semibold px-3 py-1 rounded-full inline-block">MOST POPULAR</div>}
      <h4 className="text-lg font-semibold text-indigo-700 mt-4">{title}</h4>
      <p className="text-2xl font-bold text-indigo-600 mt-2">{price}</p>
      <p className="text-sm text-gray-600 mt-2">{desc}</p>
      <ul className="mt-4 space-y-2 text-sm text-gray-600">
        {bullets.map((b,i) => <li key={i}>• {b}</li>)}
      </ul>
      <div className="mt-4">
        <button className="w-full bg-indigo-600 text-white px-4 py-2 rounded-md">Get Started</button>
      </div>
    </div>
  );
}
