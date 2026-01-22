export default function StarRating({ rating }) {
  if (!rating) return <span className="text-gray-400">N/A</span>;

  const stars = [];
  for (let i = 1; i <= 5; i++) {
    stars.push(
      <span key={i} className={i <= Math.round(rating) ? 'text-yellow-400' : 'text-gray-300'}>
        ★
      </span>
    );
  }
  return <div className="flex">{stars}</div>;
}