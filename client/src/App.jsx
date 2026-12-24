import { useCallback, useEffect, useState } from "react";
import { api } from "./api";
import MerchantForm from "./components/MerchantForm";
import MerchantDetail from "./components/MerchantDetail";

export default function App() {
  const [merchants, setMerchants] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [error, setError] = useState("");

  const run = useCallback(async (task) => {
    try {
      setError("");
      await task();
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }, []);

  const load = useCallback(async () => setMerchants(await api("/merchants")), []);
  useEffect(() => { run(load); }, [load, run]);

  const selected = merchants.find((m) => m._id === selectedId);

  return (
    <main>
      <h1>Merchant Payment Tracker</h1>
      {error && <p className="error">{error}</p>}
      <h2>Add merchant</h2>
      <MerchantForm label="Add"
        onSave={(data) => run(async () => { await api("/merchants", "POST", data); await load(); })} />
      <h2>Merchants</h2>
      {merchants.length === 0 && <p>No merchants yet.</p>}
      {merchants.map((m) => (
        <button key={m._id} onClick={() => setSelectedId(m._id)}>{m.name}</button>
      ))}
      {selected && (
        <MerchantDetail key={selected._id} merchant={selected} run={run}
          onChange={async (deleted) => { if (deleted) setSelectedId(null); await load(); }} />
      )}
    </main>
  );
}
