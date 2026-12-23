import { DISHES, rp } from "../data";
import "./app.css";
import { Dish } from "./Dish";
import { Hero } from "./Hero";

// Posisi atas tiap baris menu di halaman (px CSS), diukur dari hasil render.
export const DISH_TOP = [888, 954.1, 1020.1, 1089.7, 1155.8];

export const AppScreen: React.FC<{
  filled: boolean;
  pressed?: number;
  rowOpacity?: (i: number) => number;
  rowFlash?: (i: number) => number;
  offMark?: number;
}> = ({
  filled,
  pressed = 0,
  rowOpacity = () => 1,
  rowFlash = () => 0,
  offMark = 0,
}) => (
  <div className={filled ? "app has" : "app"} style={{ paddingBottom: 72 }}>
    <Hero filled={filled} pressed={pressed} />
    <div className="card">
      <div className="eye">People</div>
      <h2>Who was there</h2>
      <div className="addf">
        <span className="input">Dimas, Rani, Bayu</span>
        <span className="btn pri">Add</span>
      </div>
      <div className="sec">
        <div className="eye">Dishes</div>
        <h2>Who had what</h2>
      </div>
      {filled ? (
        <>
          <p className="miss">
            Add names above, then tap what each person had.
          </p>
          {DISHES.map((d, i) => (
            <div
              key={d.name}
              id={"row" + i}
              style={{
                position: "relative",
                opacity: rowOpacity(i),
                background: `rgba(243,115,56,${rowFlash(i) * 0.28})`,
                boxShadow: `0 0 0 6px rgba(243,115,56,${rowFlash(i) * 0.28})`,
              }}
            >
              <Dish index={i} />
              {d.off ? (
                <svg
                  width="118"
                  height="27"
                  viewBox="0 0 118 34"
                  preserveAspectRatio="none"
                  fill="none"
                  style={{ position: "absolute", right: 27, bottom: 7 }}
                >
                  <path
                    d="M108 7C84 0 24 0 9 11C-3 21 24 32 62 32C98 32 117 24 113 14C110 6 88 3 62 3"
                    stroke="#f37338"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    pathLength={1}
                    strokeDasharray={1}
                    strokeDashoffset={1 - offMark}
                    opacity={offMark > 0 ? 1 : 0}
                  />
                </svg>
              ) : null}
            </div>
          ))}
          <div style={{ margin: "16px 0 10px" }}>
            <span className="btn">Fix dishes or prices</span>
          </div>
          <div className="summary">Tax, service, discount and currency</div>
          <dl>
            <dt>Dishes</dt>
            <dd className="num">{rp(345000)}</dd>
            <dt>Discount</dt>
            <dd className="num">−{rp(25000)}</dd>
            <dt>Service</dt>
            <dd className="num">{rp(16000)}</dd>
            <dt>Tax</dt>
            <dd className="num">{rp(33600)}</dd>
            <dt className="big">Total</dt>
            <dd className="num big">{rp(369600)}</dd>
          </dl>
          <p style={{ margin: "10px 0 0", fontWeight: 500 }}>
            Matches the receipt
          </p>
        </>
      ) : (
        <p style={{ margin: 0, fontSize: 15, color: "#5f5f5c" }}>
          Your dishes show up here once the photo is read.
        </p>
      )}
    </div>
  </div>
);
