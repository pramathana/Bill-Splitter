import { Img, staticFile } from "remotion";
import { Plate } from "./Plate";

// Bagian atas aplikasi: navigasi, judul, tombol upload, dan lingkaran foto.
export const Hero: React.FC<{ filled: boolean; pressed?: number }> = ({
  filled,
  pressed = 0,
}) => (
  <>
    <div style={{ height: 0.1 }} />
    <nav>
      <b>Dinner bill splitter</b>
      <span className="btn" style={{ opacity: filled ? 1 : 0.4 }}>
        Undo
      </span>
      <span className="btn">New bill</span>
    </nav>
    <div className="hero">
      <div>
        <div className="eye">Split bill</div>
        <h1>One receipt, everyone pays their part</h1>
        {filled ? null : (
          <p>
            Upload the receipt and the dishes, tax and service fill in. Then tap
            what each person had.
          </p>
        )}
        <span className="btn pri go" style={{ scale: 1 - pressed * 0.06 }}>
          {filled ? "Upload another receipt" : "Upload receipt photo"}
        </span>
      </div>
      <div className="orb">
        <div className="drop">
          {filled ? <Img src={staticFile("receipt-photo.png")} /> : <Plate />}
          <span className="sat">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#141413"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 20V4M5 11l7-7 7 7" />
            </svg>
          </span>
        </div>
      </div>
    </div>
  </>
);
