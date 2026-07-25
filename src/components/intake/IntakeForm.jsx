import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, FileText, Upload, X } from 'lucide-react';
import { base44 } from '@/api/base44Client';

const SERVICE_OPTIONS = [
  ['web-design', 'Website and web operations'],
  ['seo', 'Search and local discovery'],
  ['ads', 'Paid acquisition or Google Ads'],
  ['lead-handling', 'Lead or quote workflow'],
  ['internal-tools', 'Internal operations tool'],
  ['workflows', 'Automation or AI'],
  ['streaming-production', 'Live production'],
  ['multiple', 'Not sure or mixed scope'],
];

const BUDGET_RANGES = [
  ['under-5k', 'Under $5,000'],
  ['5k-15k', '$5,000 – $15,000'],
  ['15k-50k', '$15,000 – $50,000'],
  ['50k-plus', '$50,000+'],
  ['not-sure', 'Not sure yet'],
];

const TIMELINES = [
  ['asap', 'As soon as possible'],
  ['1-month', 'Within one month'],
  ['1-3-months', 'One to three months'],
  ['3-plus', 'Three months or more'],
  ['flexible', 'Flexible'],
];

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const ALLOWED_TYPES = [
  'image/png', 'image/jpeg', 'image/webp', 'image/heic', 'image/heic-sequence',
  'application/pdf', 'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];
const DRAFT_KEY = 'operator_intake_preferences';
const emptyForm = { clientName: '', clientEmail: '', company: '', service: '', budget: '', timeline: '', clientNeeds: '' };

function validEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export default function IntakeForm() {
  const [formData, setFormData] = useState(emptyForm);
  const [files, setFiles] = useState([]);
  const [errors, setErrors] = useState({
    clientName: undefined,
    clientEmail: undefined,
    company: undefined,
    service: undefined,
    budget: undefined,
    timeline: undefined,
    clientNeeds: undefined,
    files: undefined,
  });
  const [status, setStatus] = useState('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const formRef = useRef(null);

  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(DRAFT_KEY) || '{}');
      setFormData((current) => ({
        ...current,
        service: saved.service || '',
        budget: saved.budget || '',
        timeline: saved.timeline || '',
      }));
    } catch {
      sessionStorage.removeItem(DRAFT_KEY);
    }
  }, []);

  useEffect(() => {
    const { service, budget, timeline } = formData;
    sessionStorage.setItem(DRAFT_KEY, JSON.stringify({ service, budget, timeline }));
  }, [formData.service, formData.budget, formData.timeline]);

  const update = (field, value) => {
    setFormData((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const validate = () => {
    const next = {
      clientName: undefined,
      clientEmail: undefined,
      company: undefined,
      service: undefined,
      budget: undefined,
      timeline: undefined,
      clientNeeds: undefined,
      files: undefined,
    };
    if (formData.clientName.trim().length < 2) next.clientName = 'Enter your name.';
    if (!validEmail(formData.clientEmail)) next.clientEmail = 'Enter a valid email address.';
    if (!formData.service) next.service = 'Choose the closest service.';
    if (formData.clientNeeds.trim().length < 20) next.clientNeeds = 'Please provide at least 20 characters.';
    setErrors(next);
    if (Object.values(next).some(Boolean)) {
      requestAnimationFrame(() => formRef.current?.querySelector('[aria-invalid="true"]')?.focus());
      return false;
    }
    return true;
  };

  const addFiles = (fileList) => {
    const accepted = [];
    const rejected = [];
    Array.from(fileList).forEach((file) => {
      if (!ALLOWED_TYPES.includes(file.type)) rejected.push(`${file.name}: unsupported type`);
      else if (file.size > MAX_FILE_SIZE) rejected.push(`${file.name}: exceeds 10 MB`);
      else if (files.length + accepted.length >= 5) rejected.push(`${file.name}: five-file limit`);
      else accepted.push(file);
    });
    setFiles((current) => [...current, ...accepted]);
    setErrors((current) => ({ ...current, files: rejected.join('. ') || undefined }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) return;
    setStatus('submitting');
    setStatusMessage('Submitting your project brief.');
    try {
      const file_urls = [];
      for (const file of files) {
        const upload = await base44.integrations.Core.UploadFile({ file });
        file_urls.push(upload.file_url);
      }
      await base44.entities.LeadSubmission.create({
        client_name: formData.clientName,
        client_email: formData.clientEmail,
        company: formData.company,
        service: formData.service,
        conditional_answer: '',
        budget: formData.budget,
        timeline: formData.timeline,
        scope: formData.clientNeeds,
        file_urls,
        status: 'new',
      });
      setFormData(emptyForm);
      setFiles([]);
      sessionStorage.removeItem(DRAFT_KEY);
      setStatus('success');
      setStatusMessage('Project received. I’ll review it and reply by email.');
    } catch (error) {
      console.error('[IntakeForm] Submission failed:', error?.message || 'Request failed');
      setStatus('error');
      setStatusMessage('The project could not be submitted. Try again or email orders@operator.ink.');
    }
  };

  const fieldClass = (name) => `signal-field${errors[name] ? ' signal-field--error' : ''}`;

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="signal-form" aria-labelledby="intake-heading">
      <div aria-live="polite" aria-atomic="true" role={status === 'error' ? 'alert' : 'status'}>
        {statusMessage && (
          <p className={`signal-form__status${status === 'error' ? ' is-error' : ''}`}>
            {statusMessage}
          </p>
        )}
      </div>

      <div className="signal-form__pair">
        <Field id="intake-name" label="Name" error={errors.clientName} required>
          <input id="intake-name" required aria-required="true" autoComplete="name" className={fieldClass('clientName')} value={formData.clientName} onChange={(e) => update('clientName', e.target.value)} aria-invalid={Boolean(errors.clientName)} aria-describedby={errors.clientName ? 'intake-name-error' : undefined} />
        </Field>
        <Field id="intake-email" label="Email" error={errors.clientEmail} required>
          <input id="intake-email" type="email" required aria-required="true" autoComplete="email" className={fieldClass('clientEmail')} value={formData.clientEmail} onChange={(e) => update('clientEmail', e.target.value)} aria-invalid={Boolean(errors.clientEmail)} aria-describedby={errors.clientEmail ? 'intake-email-error' : undefined} />
        </Field>
      </div>

      <Field id="intake-company" label="Company or project" hint="Optional">
        <input id="intake-company" autoComplete="organization" className={fieldClass('company')} value={formData.company} onChange={(e) => update('company', e.target.value)} />
      </Field>

      <Field id="intake-service" label="Where should we start?" error={errors.service} required>
        <select id="intake-service" required aria-required="true" className={fieldClass('service')} value={formData.service} onChange={(e) => update('service', e.target.value)} aria-invalid={Boolean(errors.service)} aria-describedby={errors.service ? 'intake-service-error' : undefined}>
          <option value="">Choose a service</option>
          {SERVICE_OPTIONS.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
      </Field>

      <div className="signal-form__pair">
        <Field id="intake-budget" label="Budget range" hint="Optional">
          <select id="intake-budget" className={fieldClass('budget')} value={formData.budget} onChange={(e) => update('budget', e.target.value)}>
            <option value="">Select a range</option>
            {BUDGET_RANGES.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </Field>
        <Field id="intake-timeline" label="Timeline" hint="Optional">
          <select id="intake-timeline" className={fieldClass('timeline')} value={formData.timeline} onChange={(e) => update('timeline', e.target.value)}>
            <option value="">Select a timeline</option>
            {TIMELINES.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </Field>
      </div>

      <Field id="intake-scope" label="What needs to change?" error={errors.clientNeeds} required>
        <textarea id="intake-scope" rows={5} required aria-required="true" className={fieldClass('clientNeeds')} placeholder="Describe the current constraint, what you have tried, and what a useful result would look like." value={formData.clientNeeds} onChange={(e) => update('clientNeeds', e.target.value)} aria-invalid={Boolean(errors.clientNeeds)} aria-describedby={errors.clientNeeds ? 'intake-scope-error intake-scope-hint' : 'intake-scope-hint'} />
        <p id="intake-scope-hint" className="signal-form__hint">{formData.clientNeeds.trim().length} / 20 characters minimum</p>
      </Field>

      <div className="signal-form__group" role="group" aria-labelledby="intake-files-label">
        <div className="signal-form__label-row">
          <span id="intake-files-label" className="signal-form__legend">Attachments</span>
          <span>Optional · five files · 10 MB each</span>
        </div>
        <label htmlFor="intake-files" className="signal-upload">
          <Upload className="h-5 w-5" aria-hidden="true" /> Upload PDF, DOCX, PNG, JPG, WEBP, or HEIC
          <input id="intake-files" type="file" multiple className="sr-only" accept=".pdf,.doc,.docx,.png,.jpg,.jpeg,.webp,.heic" onChange={(e) => { addFiles(e.target.files); e.target.value = ''; }} aria-describedby={errors.files ? 'intake-files-error' : undefined} />
        </label>
        {files.map((file, index) => (
          <div className="signal-uploaded-file" key={`${file.name}-${file.size}`}>
            <FileText className="h-4 w-4 text-[#3158f4]" aria-hidden="true" />
            <span>{file.name}</span>
            <button type="button" onClick={() => setFiles((current) => current.filter((_, itemIndex) => itemIndex !== index))} aria-label={`Remove ${file.name}`}>
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        ))}
        {errors.files ? <p id="intake-files-error" className="signal-form__error">{errors.files}</p> : null}
      </div>

      <button type="submit" disabled={status === 'submitting'} className="signal-submit">
        {status === 'submitting' ? 'Submitting…' : 'Send project brief'} <ArrowRight aria-hidden="true" />
      </button>
      <p className="signal-form__privacy">Draft preferences stay in this browser tab only. Names, email addresses, company names, scope, and files are not saved as drafts.</p>
    </form>
  );
}

function Field({ id, label, hint = '', error = '', required = false, children }) {
  return (
    <div className="signal-form__group">
      <div className="signal-form__label-row">
        <label htmlFor={id}>
          {label}{required ? <span aria-hidden="true"> *</span> : null}
        </label>
        {hint ? <span>{hint}</span> : null}
      </div>
      {children}
      {error ? <p id={`${id}-error`} className="signal-form__error">{error}</p> : null}
    </div>
  );
}
