import { useCallback, useEffect, useState } from "react";
import { Pencil, Plus, Trash2, X } from "lucide-react";
import { designationsService, type Designation } from "../../../shared/api/user.service";
import { getApiErrorMessage } from "../../../shared/lib/api-error";


export default function DesignationManager() {
  const [designations, setDesignations] = useState<Designation[]>([]);
  const [name, setName] = useState("");
  const [editing, setEditing] = useState<Designation | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const loadDesignations = useCallback(async () => {
    setLoading(true);
    try {
      const response = await designationsService.list();
      setDesignations(response.data ?? []);
    } catch (caughtError) {
      setError(getApiErrorMessage(caughtError));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => void loadDesignations(), 0);
    return () => window.clearTimeout(timeoutId);
  }, [loadDesignations]);

  const resetForm = () => { setEditing(null); setName(""); setError(""); };
  const submit = async () => {
        if (!name) { setError("Designation name is required."); return; }
    const duplicate = designations.some((designation) => designation.id !== editing?.id && designation.name.toUpperCase() === name);
    if (duplicate) { setError("That designation already exists."); return; }
    setSaving(true); setError("");
    try {
      if (editing) await designationsService.update(editing.id, name);
      else await designationsService.create(name);
      resetForm();
      await loadDesignations();
    } catch (caughtError) {
      setError(getApiErrorMessage(caughtError));
    } finally { setSaving(false); }
  };
  const remove = async (designation: Designation) => {
    if (!window.confirm(`Delete the designation “${designation.name}”?`)) return;
    setError("");
    try { await designationsService.remove(designation.id); await loadDesignations(); }
    catch (caughtError) { setError(getApiErrorMessage(caughtError)); }
  };

  return (
    <section className="max-w-3xl rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-end gap-3 border-b border-slate-100 pb-5">
        <label className="min-w-0 flex-1 text-sm font-semibold text-slate-700">
          {editing ? "Edit designation" : "New designation"}
          <input className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500" onChange={(event) => setName((event.target.value).trim().toUpperCase())} placeholder="e.g. SOFTWARE ENGINEER" value={name} />
        </label>
        <button className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50" disabled={saving} onClick={() => void submit()} type="button"><Plus className="h-4 w-4" />{saving ? "Saving..." : editing ? "Save" : "Add"}</button>
        {editing ? <button aria-label="Cancel editing designation" className="rounded-lg border border-slate-200 p-2.5 text-slate-600" onClick={resetForm} type="button"><X className="h-4 w-4" /></button> : null}
      </div>
      {error ? <p className="mt-4 text-sm text-rose-600">{error}</p> : null}
      <div className="mt-4 overflow-hidden rounded-lg border border-slate-200">
        <table className="w-full text-left text-sm"><thead className="bg-slate-50 text-slate-600"><tr><th className="px-4 py-3">Designation</th><th className="px-4 py-3 text-right">Actions</th></tr></thead>
          <tbody className="divide-y divide-slate-200">
            {loading ? <tr><td className="px-4 py-6 text-center text-slate-500" colSpan={2}>Loading designations…</td></tr> : designations.length === 0 ? <tr><td className="px-4 py-6 text-center text-slate-500" colSpan={2}>No designations yet.</td></tr> : designations.map((designation) => <tr key={designation.id}><td className="px-4 py-3 font-medium text-slate-800">{designation.name}</td><td className="px-4 py-3"><div className="flex justify-end gap-2"><button className="inline-flex items-center gap-1 rounded bg-blue-100 px-3 py-1.5 text-blue-700" onClick={() => { setEditing(designation); setName(designation.name); setError(""); }} type="button"><Pencil className="h-3.5 w-3.5" />Edit</button><button className="inline-flex items-center gap-1 rounded bg-rose-100 px-3 py-1.5 text-rose-700" onClick={() => void remove(designation)} type="button"><Trash2 className="h-3.5 w-3.5" />Delete</button></div></td></tr>)}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-slate-500">Names are saved in capital letters (for example, SOFTWARE_ENGINEER).</p>
    </section>
  );
}