'use client';
import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { STATES, DISCIPLINES } from './options';
import './DepartmentEnquiryForm.css';

const EMPTY = { name: '', email: '', mobile: '', state: '', city: '', discipline: '', school: '', program: '', captcha: '', consent: false };

export default function DepartmentEnquiryForm() {
  const [f, setF] = useState(EMPTY);
  const [cap, setCap] = useState({ svg: '', token: '' });
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);

  async function loadCaptcha() {
    const res = await fetch('/api/captcha', { cache: 'no-store' });
    if (res.ok) setCap(await res.json());
    else setMsg('Captcha could not load. Check CAPTCHA_SECRET.');
    setF((p) => ({ ...p, captcha: '' }));
  }
  useEffect(() => { loadCaptcha(); }, []);

  // changing a parent dropdown clears its children
  const reset: Record<string, object> = { state: { city: '' }, discipline: { school: '', program: '' }, school: { program: '' } };
  const set = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setF((p) => ({ ...p, [name]: type === 'checkbox' ? checked : value, ...reset[name] }));
  };

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg('');
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...f, captchaToken: cap.token }),
      });
      const out = await res.json();
      if (res.ok) setF(EMPTY);
      setMsg(res.ok ? (out.test ? 'Test mode: form works, NPF not connected yet.' : 'Thank you! We will contact you soon.') : out.error);
    } catch {
      setMsg('Could not submit, please try again');
    }
    await loadCaptcha();
    setBusy(false);
  }

  const select = (name: 'state' | 'city' | 'discipline' | 'school' | 'program', label: string, list: string[], required = true) => (
    <select name={name} value={f[name]} onChange={set} required={required} aria-label={label}>
      <option value="">{`Select ${label}${required ? ' *' : ''}`}</option>
      {list.map((o) => <option key={o}>{o}</option>)}
    </select>
  );
  const schools = DISCIPLINES[f.discipline] || {};

  return (
    <form className="enq" onSubmit={submit}>
      
      <input name="name" placeholder="Enter Name *" value={f.name} onChange={set} required />
      <input name="email" type="email" placeholder="Enter Email Address *" value={f.email} onChange={set} required />
      <input name="mobile" type="tel" placeholder="Mobile Number" value={f.mobile} onChange={set} maxLength={10} />
      {select('state', 'State', Object.keys(STATES))}
      {select('city', 'City', STATES[f.state] || [])}
      {select('discipline', 'Discipline', Object.keys(DISCIPLINES))}
      {select('school', 'School', Object.keys(schools))}
      {select('program', 'Program', schools[f.school] || [], false)}
      <div className="enq-captcha">
        <div className="enq-captchaBox">
          <span dangerouslySetInnerHTML={{ __html: cap.svg }} />
          <button type="button" onClick={loadCaptcha} aria-label="Refresh captcha">↻</button>
        </div>
        <input name="captcha" placeholder="Enter Captcha" value={f.captcha} onChange={set} required autoComplete="off" />
      </div>
      <label className="enq-consent">
        <input type="checkbox" name="consent" checked={f.consent} onChange={set} required />
        <span>I authorize JNU to contact me with notifications / updates via call/ email/ SMS/ WhatsApp which overrides DND/NDNC registration</span>
      </label>
      <button className="enq-submit" disabled={busy}>{busy ? 'Submitting…' : 'Submit'}</button>
      <p role="status">{msg}</p>
    </form>
  );
}
