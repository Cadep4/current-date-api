export default function handler(req, res) {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const hh = String(now.getHours()).padStart(2, '0');
  const min = String(now.getMinutes()).padStart(2, '0');

  res.setHeader('Access-Control-Allow-Origin', '*'); // fixes CORS
  res.status(200).json({
    current_date: `${yyyy}-${mm}-${dd}`,
    current_datetime: `${yyyy}-${mm}-${dd}T${hh}:${min}:00`
  });
}