import { DISHES, rp } from "../data";

// Satu baris menu, sama seperti di aplikasi. Di aplikasi asli baris ini redup
// 40% sampai ada nama; di iklan dibuat penuh supaya terbaca.
export const Dish: React.FC<{ index: number }> = ({ index }) => {
  const d = DISHES[index];
  return (
    <div className="dish">
      <div className="m">
        <span className="box" />
        <b>
          {d.name}
          {d.qty > 1 ? " ×" + d.qty : ""}
          <small>Nobody yet</small>
        </b>
        <span className="num">
          {rp(d.total)}
          {d.off ? <small>{rp(d.off)} off</small> : null}
        </span>
      </div>
      <span className="t">All</span>
    </div>
  );
};
