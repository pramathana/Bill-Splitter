import { DISHES, plain, rp } from "../data";
import { PEOPLE } from "../theme";
import "./app.css";
import { Hero } from "./Hero";

type Vars = React.CSSProperties & { "--c"?: string };
const tint = (i: number): Vars => ({ "--c": PEOPLE[i].color });
const press = (on: boolean) => ({ scale: on ? "0.95" : "1" });

const Caret = () => (
  <span
    style={{
      display: "inline-block",
      width: 2,
      height: 20,
      background: "#3860be",
      verticalAlign: "-4px",
      margin: "0 -1px",
    }}
  />
);

const Chevron = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
    <path
      d="M2 4l4 4 4-4"
      stroke="#fff"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

const Ring: React.FC<{ on: number; radius?: number }> = ({
  on,
  radius = 999,
}) =>
  on > 0 ? (
    <span
      style={{
        position: "absolute",
        inset: -5,
        borderRadius: radius,
        border: "3.5px solid #f37338",
        opacity: on,
        scale: String(1.12 - 0.12 * on),
      }}
    />
  ) : null;

export type SideState = {
  head: string;
  grow: number; // 0-1: bar dan angka per orang
  payer?: number; // kuat highlight 0-1
  round?: number;
  open?: number; // rincian Rani 0-1
  done?: boolean[]; // Rani, Bayu, Sari
  payText?: string;
  typing?: boolean;
  copied?: boolean;
};

export const SHARES = [88600, 103000, 89000, 89000];
const RANI: [string, number][] = [
  ["Ayam Bakar Madu", 58000],
  ["Gurame Asam Manis (1/4)", 30000],
  ["Es Teh Manis (1/4)", 8000],
  ["Tax, service, other", 6845],
  ["Rounding", 155],
];

const Side: React.FC<{ s: SideState; pressed?: string }> = ({ s, pressed }) => (
  <div className="card side" id="side">
    <div className="eye">Settle up</div>
    <h2 style={{ fontVariantNumeric: "tabular-nums" }}>{s.head}</h2>
    <div className="bar">
      {SHARES.map((v, i) => (
        <span
          key={i}
          style={{
            background: PEOPLE[i].color,
            width: `${(v / 369600) * 100 * s.grow}%`,
          }}
        />
      ))}
    </div>
    <div className="ch" style={{ margin: "20px 0" }}>
      <div>
        Who paid the bill
        <span className="input select" id="payer">
          Dimas
          <Chevron />
          <Ring on={s.payer ?? 0} />
        </span>
      </div>
      <div>
        Round shares to
        <span className="input select" id="round">
          {rp(1000)}
          <Chevron />
          <Ring on={s.round ?? 0} />
        </span>
      </div>
    </div>
    {PEOPLE.map((p, i) => {
      const done = i > 0 && s.done?.[i - 1];
      const open = i === 1 ? (s.open ?? 0) : 0;
      return (
        <div key={p.name} className={done ? "p done" : "p"} style={tint(i)}>
          <div className="h">
            <span className="av">{p.name[0]}</span>
            <b>{p.name}</b>
            <span className="big">
              {rp(Math.round((SHARES[i] * s.grow) / 100) * 100)}
            </span>
          </div>
          <div className="f">
            {i === 0 ? (
              <small>Paid the bill, own share</small>
            ) : (
              <span className="ck">
                <u
                  id={"paid" + i}
                  style={{ background: done ? "#f37338" : "#fff" }}
                >
                  {done ? (
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path
                        d="M2.5 8.5l3.5 3.5 7.5-8"
                        stroke="#fff"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ) : null}
                </u>
                Paid back
              </span>
            )}
            <span className="d" id={"open" + i}>
              {open > 0 ? "Hide details" : "See details"}
            </span>
          </div>
          {open > 0 ? (
            <dl>
              {RANI.map(([k, v], n) => {
                const o = Math.min(1, Math.max(0, open * RANI.length - n));
                return [
                  <dt key={k} style={{ opacity: o }}>
                    {k}
                  </dt>,
                  <dd key={k + "v"} className="num" style={{ opacity: o }}>
                    {rp(v)}
                  </dd>,
                ];
              })}
            </dl>
          ) : null}
        </div>
      );
    })}
    <p className="hint">
      Shares are rounded to the nearest {rp(1000)}. Dimas covers or keeps the
      difference.
    </p>
    <div className="pay">
      How to pay it back
      <span className="input" id="pay">
        {s.payText || (
          <span style={{ color: "#bdb8b1" }}>
            For example, GoPay or bank transfer
          </span>
        )}
        {s.typing ? <Caret /> : null}
      </span>
    </div>
    <span className="btn copy" id="copy" style={press(pressed === "copy")}>
      {s.copied ? "Copied" : "Copy summary for the group chat"}
    </span>
  </div>
);

export const BillApp: React.FC<{
  people?: number;
  chipScale?: (i: number) => number;
  input?: string;
  active?: number;
  // w[menu][orang] = jumlah porsi
  w?: number[][];
  flash?: (i: number) => number;
  names?: string[];
  edit?: boolean;
  caretAt?: number; // posisi kursor di nama menu kedua
  panel?: boolean;
  field?: (i: number) => number;
  total?: number;
  match?: number;
  pressed?: string;
  side?: SideState;
  children?: React.ReactNode;
}> = ({
  people = 4,
  chipScale = () => 1,
  input,
  active = 0,
  w,
  flash = () => 0,
  names,
  edit,
  caretAt,
  panel,
  field = () => 0,
  total = 369600,
  match = 0,
  pressed,
  side,
  children,
}) => {
  const next = people > 0 && !edit ? PEOPLE[active + 1] : undefined;
  return (
    <div className="app has" style={{ paddingBottom: 72 }}>
      <Hero filled />
      <div className="card" id="rec">
        <div className="eye">People</div>
        <h2>Who was there</h2>
        {people > 0 ? (
          <div className="ppl">
            {PEOPLE.slice(0, people).map((p, i) => (
              <span
                key={p.name}
                className={i === active ? "per on" : "per"}
                style={{ ...tint(i), scale: String(chipScale(i)) }}
              >
                <span>{p.name}</span>
                <i>×</i>
              </span>
            ))}
          </div>
        ) : null}
        <div className="addf">
          <span
            className="input"
            style={{ color: input ? "#141413" : undefined }}
          >
            {input || (input === "" ? "" : "Dimas, Rani, Bayu")}
            {input === undefined ? null : <Caret />}
          </span>
          <span className="btn pri" id="add" style={press(pressed === "add")}>
            Add
          </span>
        </div>
        <div className="sec" id="dishes">
          <div className="eye">Dishes</div>
          <h2>Who had what</h2>
        </div>
        {edit ? null : people > 0 ? (
          <div className="act" id="act">
            Tap what they had:
            <span className="input">{PEOPLE[active].name}</span>
          </div>
        ) : (
          <p className="miss">
            Add names above, then tap what each person had.
          </p>
        )}
        {edit ? <small>Dish, quantity, line total</small> : null}
        {DISHES.map((d, i) => {
          const name = names?.[i] ?? d.name;
          if (edit) {
            const caret = i === 1 ? caretAt : undefined;
            return (
              <div className="item" key={i}>
                <div className="row">
                  <span
                    className="input"
                    id={"name" + i}
                    style={
                      caret === undefined
                        ? undefined
                        : { boxShadow: "0 0 0 3px #3860be" }
                    }
                  >
                    {caret === undefined ? (
                      name
                    ) : (
                      <>
                        {name.slice(0, caret)}
                        <Caret />
                        {name.slice(caret)}
                      </>
                    )}
                  </span>
                  <span className="input q">{d.qty}</span>
                  <span className="input num">{plain(d.total)}</span>
                  <i>×</i>
                </div>
              </div>
            );
          }
          const mine = people > 0 ? (w?.[i][active] ?? 0) : 0;
          const who = PEOPLE.filter((_, k) => w?.[i][k]);
          const all = who.length === PEOPLE.length;
          const label = !who.length
            ? "Nobody yet"
            : all && d.qty < 2
              ? "Shared by everyone"
              : who
                  .map((p) =>
                    d.qty > 1
                      ? `${p.name}\u00a0${w?.[i][PEOPLE.indexOf(p)]}`
                      : p.name,
                  )
                  .join(", ");
          return (
            <div
              key={i}
              className="dish"
              style={{
                ...tint(active),
                background: `rgba(243,115,56,${flash(i) * 0.3})`,
                boxShadow: `0 0 0 6px rgba(243,115,56,${flash(i) * 0.3})`,
              }}
            >
              <div
                className="m"
                id={"dish" + i}
                style={press(pressed === "dish" + i)}
              >
                <span id={"box" + i} className={mine ? "box on" : "box"}>
                  {mine ? (d.qty > 1 ? mine : "✓") : ""}
                </span>
                <b>
                  {name}
                  {d.qty > 1 ? " ×" + d.qty : ""}
                  <small>
                    {label}
                    {d.qty > 1 && people > 0
                      ? ". Tap again to add one more"
                      : ""}
                  </small>
                </b>
                <span className="num">
                  {rp(d.total)}
                  {d.off ? <small>{rp(d.off)} off</small> : null}
                </span>
              </div>
              <span className="t" id={"all" + i}>
                {all ? "Clear" : "All"}
              </span>
            </div>
          );
        })}
        <div className="acts">
          {next ? (
            <span
              className="btn pri"
              id="next"
              style={press(pressed === "next")}
            >
              Next: {next.name}
            </span>
          ) : null}
          {edit ? <span className="btn">Add a dish</span> : null}
          <span className="btn" id="edit" style={press(pressed === "edit")}>
            {edit ? "Done editing" : "Fix dishes or prices"}
          </span>
        </div>
        <div className="summary">
          <span id="more">Tax, service, discount and currency</span>
        </div>
        {panel ? (
          <>
            <div className="ch">
              {[
                ["Discount", "25.000"],
                ["Service, % or amount", "16.000"],
                ["Tax, % or amount", "33.600"],
                ["Other charges", "\u00a0"],
                ["Currency", "IDR"],
                ["Printed total", "369.600"],
              ].map(([k, v], i) => (
                <div key={k}>
                  {k}
                  <span className={i === 4 ? "input" : "input num"}>
                    {v}
                    <Ring on={field(i)} />
                  </span>
                </div>
              ))}
            </div>
            <div className="ck" style={{ fontWeight: 450 }}>
              <u style={{ background: "#141413" }}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M2.5 8.5l3.5 3.5 7.5-8"
                    stroke="#fff"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </u>
              Tax % is charged on top of service
            </div>
          </>
        ) : null}
        <dl id="sum">
          <dt>Dishes</dt>
          <dd className="num">{rp(345000)}</dd>
          <dt>Discount</dt>
          <dd className="num">−{rp(25000)}</dd>
          <dt>Service</dt>
          <dd className="num">{rp(16000)}</dd>
          <dt>Tax</dt>
          <dd className="num">{rp(33600)}</dd>
          <dt className="big">Total</dt>
          <dd className="num big">{rp(total)}</dd>
        </dl>
        <p style={{ margin: "10px 0 0", fontWeight: 500 }}>
          <span id="match" style={{ position: "relative" }}>
            Matches the receipt
            <svg
              width="178"
              height="44"
              viewBox="0 0 178 44"
              fill="none"
              style={{ position: "absolute", left: -16, top: -11 }}
            >
              <path
                d="M160 9C124 0 36 0 14 14C-4 27 36 41 94 41C148 41 176 30 170 18C165 8 130 4 92 4"
                stroke="#f37338"
                strokeWidth="3.4"
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={1 - match}
                opacity={match > 0 ? 1 : 0}
              />
            </svg>
          </span>
        </p>
      </div>
      {side ? <Side s={side} pressed={pressed} /> : null}
      {children}
    </div>
  );
};
