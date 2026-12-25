import { useCallback, useEffect, useState } from "react";
import { api } from "../api";
import MerchantForm from "./MerchantForm";

const today = () => new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kathmandu" });
const blank = { billType: "", amount: "", dueDate: "", paidDate: "" };

export default function MerchantDetail({ merchant, run, onChange }) {
  const [payments, setPayments] = useState([]);
  const [result, setResult] = useState(null);
  const [form, setForm] = useState(blank);
  const [saving, setSaving] = useState(false);
  const path = `/merchants/${merchant._id}`;

  const load = useCallback(async () => {
    const [list, score] = await Promise.all([api(`${path}/payments`), api(`${path}/score`)]);
    setPayments(list);
    setResult(score);
  }, [path]);

  useEffect(() => { run(load); }, [load, run]);

  const act = (request) => run(async () => { await request(); await load(); });

  async function addPayment(e) {
    e.preventDefault();
    setSaving(true);
    if (await act(() => api(`${path}/payments`, "POST", form))) setForm(blank);
    setSaving(false);
  }

  const field = (key, type, text) => (
    <label>{text}
      <input type={type} value={form[key]} required={key === "amount" || key === "dueDate"}
        min={type === "number" ? 1 : undefined} max={key === "paidDate" ? today() : undefined}
        onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
    </label>
  );

  return (
    <section>
      <h2>{merchant.name}</h2>
      <p className="score">
        {result === null ? "Loading…" : result.score === null ? "No score yet" : `Score: ${result.score}/100`}
        {result?.counted > 0 && <small> ({result.onTime} of {result.counted} on time)</small>}
      </p>

      <h3>Edit merchant</h3>
      <MerchantForm initial={merchant} label="Save"
        onSave={(data) => run(async () => { await api(path, "PUT", data); await onChange(); })} />
      <button onClick={() => window.confirm("Delete this merchant and all payments?") &&
        run(async () => { await api(path, "DELETE"); await onChange(true); })}>
        Delete merchant
      </button>

      <h3>Payments</h3>
      <form onSubmit={addPayment}>
        {field("billType", "text", "Bill type")}
        {field("amount", "number", "Amount")}
        {field("dueDate", "date", "Due date")}
        {field("paidDate", "date", "Paid date (optional)")}
        <button disabled={saving}>{saving ? "Saving…" : "Add payment"}</button>
      </form>

      {payments.length === 0 && <p>No payments yet.</p>}
      <ul>
        {payments.map((p) => (
          <li key={p._id}>
            {p.billType || "Bill"}, Rs {p.amount}, due {p.dueDate.slice(0, 10)},{" "}
            {p.paidDate ? `paid ${p.paidDate.slice(0, 10)}` : "unpaid"}{" "}
            {!p.paidDate && (
              <button onClick={() => act(() => api(`/payments/${p._id}`, "PUT", { paidDate: today() }))}>
                Mark paid
              </button>
            )}
            <button onClick={() => act(() => api(`/payments/${p._id}`, "DELETE"))}>Delete</button>
          </li>
        ))}
      </ul>
    </section>
  );
}
