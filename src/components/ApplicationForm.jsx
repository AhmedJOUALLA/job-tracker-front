import { useState } from "react";
import { STATUES } from "../constants";

const emptyForm = {
  company: "",
  position: "",
  status: "applied",
  applied_at: new Date().toISOString().slice(0, 10),
  link: "",
  notes: "",
};

export default function ApplicationForm({
  initialValues = emptyForm,
  onSubmit,
  submitLabel,
}) {
  const [form, setForm] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setSubmitting(true);

    try {
      await onSubmit(form);
    } catch (err) {
      setErrors(err.response?.data?.errors || { general: [err.message] });
    } finally {
      setSubmitting(false);
    }
  };

  const fieldError = (name) =>
    errors[name] && <small className="field-error">{errors[name][0]}</small>;

  return (
    <form className="form" onSubmit={handleSubmit}>
      {errors.general && <p className="alert">{errors.general[0]}</p>}
      <input
        name="company"
        placeholder="Company"
        value={form.company}
        onChange={handleChange}
        required
      />
      {fieldError("company")}

      <input
        name="position"
        placeholder="Position"
        value={form.position}
        onChange={handleChange}
        required
      />
      {fieldError("position")}

      <select name="status" value={form.status} onChange={handleChange} >
        {STATUES.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>
      {fieldError("status")}

      <input
        type="date"
        name="applied_at"
        value={form.applied_at}
        onChange={handleChange}
        required
      />
      {fieldError("applied_at")}

      <input
        type="url"
        name="link"
        placeholder="Link (optional)"
        value={form.link}
        onChange={handleChange}
      />
      {fieldError("link")}

      <textarea
        name="notes"
        placeholder="Notes (optional)"
        value={form.notes}
        onChange={handleChange}
      />
      {fieldError("notes")}

      <button className="btn btn-primary" type="submit" disabled={submitting}>
        {submitting ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}
