// Data demo yang dikunci. Angkanya sudah dicek di aplikasi asli (lihat rencana, bagian 4).
export const DISHES = [
  { name: "Nasi Goreng Kampung", qty: 2, total: 90000, off: 0 },
  { name: "Ayam Bkr Madu", qty: 1, total: 58000, off: 0 },
  { name: "Sate Ayam", qty: 1, total: 45000, off: 5000 },
  { name: "Gurame Asam Manis", qty: 1, total: 120000, off: 0 },
  { name: "Es Teh Manis", qty: 4, total: 32000, off: 0 },
];

export const rp = (n: number) =>
  "Rp\u00a0" + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
export const plain = (n: number) =>
  String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
