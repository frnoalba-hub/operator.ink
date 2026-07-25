import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, FileText, LockKeyhole, Upload, X } from 'lucide-react';
import SEO from '@/components/SEO';
import StickyNav from '@/components/StickyNav';
import SiteFooter from '@/components/SiteFooter';
import { base44 } from '@/api/base44Client';
import { useAuth } from '@/lib/AuthContext';

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const MAX_FILES = 20;
const ALLOWED_TYPES = ['image/png', 'image/jpeg', 'image/webp', 'application/pdf'];

const EMPTY_ERRORS = {
  name: undefined,
  email: undefined,
  projectName: undefined,
  subject: undefined,
  notes: undefined,
  files: undefined,
};

function validEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export default function Portal() {
  const {
    user,
    isAuthenticated,
    isLoadingAuth,
    isLoadingPublicSettings,
    navigateToLogin,
  } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectName, setProjectName] = useState('');
  const [subject, setSubject] = useState('');
  const [notes, setNotes] = useState('');
  const [files, setFiles] = useState([]);
  const [errors, setErrors] = useState(EMPTY_ERRORS);
  const [status, setStatus] = useState('idle');
  const formRef = useRef(null);
  const statusRef = useRef(null);

  useEffect(() => {
    if (!user) return;
    setName((current) => current || user.full_name || user.name || '');
    setEmail((current) => current || user.email || '');
  }, [user]);

  const clearFieldError = (field) => {
    setErrors((current) => ({ ...current, [field]: undefined }));
    if (status !== 'idle') setStatus('idle');
  };

  const validate = () => {
    const next = {
      ...EMPTY_ERRORS,
      name: name.trim().length < 2 ? 'Enter your name.' : undefined,
      email: validEmail(email.trim()) ? undefined : 'Enter a valid email address.',
      projectName: projectName.trim() ? undefined : 'Enter the project or account name.',
      subject: subject.trim().length >= 3 ? undefined : 'Add a short subject for this update.',
      notes: notes.trim().length >= 20 ? undefined : 'Add at least 20 characters so the next action is clear.',
    };

    const hasErrors = Object.values(next).some(Boolean);
    setErrors(next);

    if (hasErrors) {
      requestAnimationFrame(() => {
        formRef.current?.querySelector('[aria-invalid="true"]')?.focus();
      });
    }

    return !hasErrors;
  };

  const addFiles = (fileList) => {
    const accepted = [];
    const rejected = [];

    Array.from(fileList ?? []).forEach((file) => {
      if (!ALLOWED_TYPES.includes(file.type)) {
        rejected.push(`${file.name}: use PNG, JPG, WEBP, or PDF`);
      } else if (file.size > MAX_FILE_SIZE) {
        rejected.push(`${file.name}: exceeds 10 MB`);
      } else if (files.length + accepted.length >= MAX_FILES) {
        rejected.push(`A maximum of ${MAX_FILES} files can be sent at once`);
      } else {
        accepted.push(file);
      }
    });

    setFiles((current) => [...current, ...accepted]);
    setErrors((current) => ({ ...current, files: rejected.join('. ') || undefined }));
    if (status !== 'idle') setStatus('idle');
  };

  const submit = async (event) => {
    event.preventDefault();
    if (!validate()) return;

    setStatus('submitting');

    try {
      const fileUrls = [];

      for (const file of files) {
        const upload = await base44.integrations.Core.UploadFile({ file });
        if (!upload?.file_url) throw new Error('Upload did not return a file URL.');
        fileUrls.push(upload.file_url);
      }

      await base44.entities.LeadSubmission.create({
        client_name: name.trim(),
        client_email: email.trim(),
        company: projectName.trim(),
        service: 'multiple',
        scope: `[Client workspace]\n${subject.trim()}\n\n${notes.trim()}`,
        file_urls: fileUrls,
        status: 'new',
      });

      setProjectName('');
      setSubject('');
      setNotes('');
      setFiles([]);
      setErrors(EMPTY_ERRORS);
      setStatus('success');
      requestAnimationFrame(() => statusRef.current?.focus());
    } catch {
      setStatus('error');
      requestAnimationFrame(() => statusRef.current?.focus());
    }
  };

  const authPending = isLoadingAuth || isLoadingPublicSettings;

  return (
    <>
      <SEO
        title="Client workspace | Operator.ink"
        description="A private workspace for active Operator.ink clients to send project updates and files."
        canonicalUrl="https://operator.ink/Portal"
        noIndex
      />
      <div className="portal-shell">
        <a className="skip-link" href="#portal-main">Skip to client workspace</a>
        <StickyNav currentPage="portal" />

        <main id="portal-main" className="portal-main">
          {authPending ? (
            <section className="portal-gateway" aria-live="polite" aria-busy="true">
              <LockKeyhole className="portal-gateway__icon" aria-hidden="true" />
              <p className="portal-context">Client workspace</p>
              <h1 className="portal-title">Checking your sign-in.</h1>
              <p className="portal-copy">This should only take a moment.</p>
            </section>
          ) : !isAuthenticated ? (
            <section className="portal-gateway">
              <LockKeyhole className="portal-gateway__icon" aria-hidden="true" />
              <p className="portal-context">For active engagements</p>
              <h1 className="portal-title">Client workspace.</h1>
              <p className="portal-copy">
                Sign in to send an update or supporting files for work already in progress.
                If you are starting something new, use the public project brief instead.
              </p>
              <button type="button" className="portal-sign-in" onClick={navigateToLogin}>
                Sign in to the workspace
                <ArrowRight aria-hidden="true" />
              </button>
              <a className="portal-back-link" href="/#contact">
                <ArrowLeft aria-hidden="true" />
                Start a new project
              </a>
              <p className="portal-privacy">Project details are not saved as browser drafts.</p>
            </section>
          ) : (
            <section className="portal-workspace" aria-labelledby="portal-heading">
              <header className="portal-header">
                <div>
                  <p className="portal-context">Client workspace</p>
                  <h1 id="portal-heading" className="portal-title">Send an update.</h1>
                </div>
                {user?.email ? (
                  <p className="portal-session">
                    Signed in as <span>{user.email}</span>
                  </p>
                ) : null}
              </header>

              <div className="portal-intro">
                <p>
                  Use this page for decisions, access notes, files, or changes tied to an
                  existing engagement. One clear update keeps the next action visible.
                </p>
              </div>

              <form
                ref={formRef}
                className="portal-form"
                onSubmit={submit}
                noValidate
                aria-describedby="portal-form-note"
              >
                <div
                  ref={statusRef}
                  className={`portal-status portal-status--${status}`}
                  role={status === 'error' ? 'alert' : 'status'}
                  aria-live="polite"
                  tabIndex={status === 'success' || status === 'error' ? -1 : undefined}
                >
                  {status === 'success' ? (
                    <p>
                      <Check aria-hidden="true" />
                      Your update was sent. We will follow up by email.
                    </p>
                  ) : null}
                  {status === 'error' ? (
                    <p>
                      The update could not be sent. Try again, or email{' '}
                      <a href="mailto:orders@operator.ink">orders@operator.ink</a>.
                    </p>
                  ) : null}
                </div>

                <div className="portal-form__row">
                  <Field id="portal-name" label="Your name" error={errors.name}>
                    <input
                      id="portal-name"
                      className={`portal-control${errors.name ? ' portal-control--error' : ''}`}
                      autoComplete="name"
                      value={name}
                      onChange={(event) => {
                        setName(event.target.value);
                        clearFieldError('name');
                      }}
                      required
                      aria-required="true"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'portal-name-error' : undefined}
                    />
                  </Field>

                  <Field id="portal-email" label="Email" error={errors.email}>
                    <input
                      id="portal-email"
                      className={`portal-control${errors.email ? ' portal-control--error' : ''}`}
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(event) => {
                        setEmail(event.target.value);
                        clearFieldError('email');
                      }}
                      required
                      aria-required="true"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'portal-email-error' : undefined}
                    />
                  </Field>
                </div>

                <Field id="portal-project" label="Project or account" error={errors.projectName}>
                  <input
                    id="portal-project"
                    className={`portal-control${errors.projectName ? ' portal-control--error' : ''}`}
                    value={projectName}
                    onChange={(event) => {
                      setProjectName(event.target.value);
                      clearFieldError('projectName');
                    }}
                    required
                    aria-required="true"
                    aria-invalid={Boolean(errors.projectName)}
                    aria-describedby={errors.projectName ? 'portal-project-error' : undefined}
                  />
                </Field>

                <Field id="portal-subject" label="What is this update about?" error={errors.subject}>
                  <input
                    id="portal-subject"
                    className={`portal-control${errors.subject ? ' portal-control--error' : ''}`}
                    value={subject}
                    onChange={(event) => {
                      setSubject(event.target.value);
                      clearFieldError('subject');
                    }}
                    placeholder="Example: Homepage copy approval"
                    required
                    aria-required="true"
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'portal-subject-error' : undefined}
                  />
                </Field>

                <Field
                  id="portal-notes"
                  label="Update and next action"
                  error={errors.notes}
                  hint={`${notes.trim().length} of 20 characters minimum`}
                >
                  <textarea
                    id="portal-notes"
                    className={`portal-control portal-control--textarea${errors.notes ? ' portal-control--error' : ''}`}
                    rows={7}
                    value={notes}
                    onChange={(event) => {
                      setNotes(event.target.value);
                      clearFieldError('notes');
                    }}
                    placeholder="What changed, what do you need reviewed, and what should happen next?"
                    required
                    aria-required="true"
                    aria-invalid={Boolean(errors.notes)}
                    aria-describedby={errors.notes ? 'portal-notes-error' : 'portal-notes-hint'}
                  />
                </Field>

                <div
                  className={`portal-field${errors.files ? ' portal-field--error' : ''}`}
                  role="group"
                  aria-labelledby="portal-files-label"
                  aria-describedby={errors.files ? 'portal-files-error' : 'portal-files-hint'}
                >
                  <span id="portal-files-label" className="portal-label">Supporting files</span>
                  <label className="portal-upload" htmlFor="portal-files">
                    <Upload aria-hidden="true" />
                    <span>
                      <strong>Choose files</strong>
                      <small>PNG, JPG, WEBP, or PDF. Up to 10 MB each.</small>
                    </span>
                    <input
                      id="portal-files"
                      className="portal-file-input"
                      type="file"
                      multiple
                      accept=".png,.jpg,.jpeg,.webp,.pdf"
                      aria-invalid={Boolean(errors.files)}
                      aria-describedby={errors.files ? 'portal-files-error' : 'portal-files-hint'}
                      onChange={(event) => {
                        addFiles(event.target.files);
                        event.target.value = '';
                      }}
                    />
                  </label>
                  {errors.files ? (
                    <p id="portal-files-error" className="portal-error">{errors.files}</p>
                  ) : (
                    <p id="portal-files-hint" className="portal-hint">
                      Optional. Send no more than {MAX_FILES} files at once.
                    </p>
                  )}

                  {files.length > 0 ? (
                    <ul className="portal-file-list" aria-label="Files ready to send">
                      {files.map((file, index) => (
                        <li className="portal-file" key={`${file.name}-${file.size}`}>
                          <FileText aria-hidden="true" />
                          <span>{file.name}</span>
                          <button
                            type="button"
                            onClick={() => {
                              setFiles((current) => current.filter((_, itemIndex) => itemIndex !== index));
                              clearFieldError('files');
                            }}
                            aria-label={`Remove ${file.name}`}
                          >
                            <X aria-hidden="true" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>

                <div className="portal-form__submit">
                  <button
                    type="submit"
                    className="portal-submit"
                    disabled={status === 'submitting'}
                    aria-busy={status === 'submitting'}
                  >
                    {status === 'submitting' ? 'Sending update…' : 'Send update'}
                    <ArrowRight aria-hidden="true" />
                  </button>
                  <p id="portal-form-note">
                    Contact details, notes, and files are sent only when you submit this form.
                    They are not stored as browser drafts.
                  </p>
                </div>
              </form>
            </section>
          )}
        </main>

        <SiteFooter />
      </div>
    </>
  );
}

function Field({ id, label, error, hint = undefined, children }) {
  return (
    <div className={`portal-field${error ? ' portal-field--error' : ''}`}>
      <label htmlFor={id} className="portal-label">
        {label}
        <span aria-hidden="true"> *</span>
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="portal-error">{error}</p>
      ) : hint ? (
        <p id={`${id}-hint`} className="portal-hint">{hint}</p>
      ) : null}
    </div>
  );
}
