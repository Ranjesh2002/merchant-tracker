import { useState } from "react";

const empty = { name: "", phone: "", businessType: "", location: "" };

export default function MerchantForm({ initial, onSave, label }) {
  const [form, setForm] = useState({ ...empty, ...initial });

  async function submit(e) {
    e.preventDefault();
    if ((await onSave(form)) && !initial) setForm(empty);
  }

  return (
    <form onSubmit={submit}>
      {Object.keys(empty).map((key) => (
        <input key={key} placeholder={key === "businessType" ? "Business type" : key[0].toUpperCase() + key.slice(1)} value={form[key]}
          required={key === "name" || key === "phone"}
          onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
      ))}
      <button>{label}</button>
    </form>
  );
}
