// @ts-nocheck
import { useEffect, useId, useRef, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  ChevronDown,
  Download,
  Eye,
  FileText,
  Paperclip,
  RefreshCw,
  X,
} from 'lucide-react';
import { base44 } from '@/api/base44Client';
import SEO from '@/components/SEO';

const SERVICE_LABELS = {
  'web-design': 'Web Design & Operations',
  seo: 'GEO, AEO & SEO',
  workflows: 'Workflows & AI Agents',
  ads: 'Ads & Brand Identity',
  'lead-handling': 'Lead Handling & Follow-up',
  'internal-tools': 'Company-specific Software',
  'streaming-production': 'Streaming Production',
  multiple: 'Multiple Services',
};

const BUDGET_LABELS = {
  'under-5k': 'Under $5k',
  '5k-15k': '$5k – $15k',
  '15k-50k': '$15k – $50k',
  '50k-plus': '$50k+',
  'not-sure': 'Not sure',
};

const TIMELINE_LABELS = {
  asap: 'ASAP',
  '1-month': 'Within 1 month',
  '1-3-months': '1–3 months',
  '3-plus': '3+ months',
  flexible: 'Flexible',
};

const STATUS_OPTIONS = [
  { value: 'new', label: 'New' },
  { value: 'reviewed', label: 'Reviewed' },
  { value: 'in-progress', label: 'In progress' },
  { value: 'closed', label: 'Closed' },
];

const LEADS_TITLE = 'Lead submissions | Operator.ink';
const LEADS_DESC = 'Private Operator.ink lead review workspace.';

function isImage(url) {
  return /\.(avif|gif|jpe?g|png|svg|webp)(\?|$)/i.test(url);
}

function getFileName(url) {
  try {
    const parts = new URL(url).pathname.split('/');
    return decodeURIComponent(parts.at(-1)) || 'Attachment';
  } catch {
    return 'Attachment';
  }
}

function toDate(value) {
  const date = value ? new Date(value) : null;
  return date && !Number.isNaN(date.getTime()) ? date : null;
}

function formatDate(value, includeTime = false) {
  const date = toDate(value);
  if (!date) return 'Date unavailable';

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    ...(includeTime ? { hour: 'numeric', minute: '2-digit' } : {}),
  }).format(date);
}

function Attachment({ url, index }) {
  const [previewOpen, setPreviewOpen] = useState(false);
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);
  const closeRef = useRef(null);
  const titleId = useId();
  const image = isImage(url);
  const name = getFileName(url);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (previewOpen && !dialog.open) {
      dialog.showModal();
      requestAnimationFrame(() => closeRef.current?.focus());
    } else if (!previewOpen && dialog.open) {
      dialog.close();
    }
  }, [previewOpen]);

  const handleClose = () => {
    setPreviewOpen(false);
  };

  const handleDialogClose = () => {
    setPreviewOpen(false);
    requestAnimationFrame(() => triggerRef.current?.focus());
  };

  return (
    <li className="leads-attachment">
      {image ? (
        <button
          ref={triggerRef}
          type="button"
          className="leads-attachment__preview"
          onClick={() => setPreviewOpen(true)}
          aria-label={`Preview ${name}`}
        >
          <img src={url} alt="" className="leads-attachment__thumbnail" />
          <Eye aria-hidden="true" className="leads-attachment__preview-icon" />
        </button>
      ) : (
        <span className="leads-attachment__file-icon" aria-hidden="true">
          <FileText />
        </span>
      )}

      <span className="leads-attachment__copy">
        <strong className="leads-attachment__name">{name}</strong>
        <span className="leads-attachment__number">Attachment {index + 1}</span>
      </span>

      <a
        href={url}
        download
        target="_blank"
        rel="noopener noreferrer"
        className="leads-attachment__download"
        aria-label={`Open or download ${name}`}
      >
        <Download aria-hidden="true" />
        <span>Open file</span>
      </a>

      {image && (
        <dialog
          ref={dialogRef}
          className="leads-dialog"
          aria-labelledby={titleId}
          onCancel={(event) => {
            event.preventDefault();
            handleClose();
          }}
          onClose={handleDialogClose}
          onClick={(event) => {
            if (event.target === event.currentTarget) handleClose();
          }}
        >
          <div className="leads-dialog__frame">
            <div className="leads-dialog__header">
              <h2 id={titleId} className="leads-dialog__title">
                {name}
              </h2>
              <button
                ref={closeRef}
                type="button"
                className="leads-dialog__close"
                onClick={handleClose}
                aria-label="Close attachment preview"
              >
                <X aria-hidden="true" />
              </button>
            </div>
            <img src={url} alt={name} className="leads-dialog__image" />
            <a
              href={url}
              download
              target="_blank"
              rel="noopener noreferrer"
              className="leads-dialog__download"
            >
              <Download aria-hidden="true" />
              Open original
            </a>
          </div>
        </dialog>
      )}
    </li>
  );
}

function LeadDetails({ lead, panelId, triggerId }) {
  const submittedDate = toDate(lead.created_date);

  return (
    <section
      id={panelId}
      className="leads-details"
      aria-labelledby={triggerId}
    >
      <div className="leads-details__contact">
        <h3>Contact</h3>
        <a href={`mailto:${lead.client_email}`}>{lead.client_email}</a>
        {lead.company && <p>{lead.company}</p>}
      </div>

      <dl className="leads-facts">
        <div>
          <dt>Service</dt>
          <dd>{SERVICE_LABELS[lead.service] || lead.service || 'Not specified'}</dd>
        </div>
        <div>
          <dt>Budget</dt>
          <dd>{BUDGET_LABELS[lead.budget] || lead.budget || 'Not specified'}</dd>
        </div>
        <div>
          <dt>Timeline</dt>
          <dd>{TIMELINE_LABELS[lead.timeline] || lead.timeline || 'Not specified'}</dd>
        </div>
      </dl>

      {lead.conditional_answer && (
        <div className="leads-details__section">
          <h3>Follow-up answer</h3>
          <p>{lead.conditional_answer}</p>
        </div>
      )}

      <div className="leads-details__section">
        <h3>Project scope</h3>
        <p className="leads-details__scope">
          {lead.scope || 'No project scope was provided.'}
        </p>
      </div>

      {lead.file_urls?.length > 0 && (
        <div className="leads-details__section">
          <h3 className="leads-details__attachments-heading">
            <Paperclip aria-hidden="true" />
            Attachments ({lead.file_urls.length})
          </h3>
          <ul className="leads-attachments">
            {lead.file_urls.map((url, index) => (
              <Attachment key={`${url}-${index}`} url={url} index={index} />
            ))}
          </ul>
        </div>
      )}

      <p className="leads-details__submitted">
        Submitted{' '}
        {submittedDate ? (
          <time dateTime={submittedDate.toISOString()}>
            {formatDate(lead.created_date, true)}
          </time>
        ) : (
          'on an unavailable date'
        )}
      </p>
    </section>
  );
}

export default function Leads() {
  const [expandedId, setExpandedId] = useState(null);
  const queryClient = useQueryClient();

  const {
    data: leads = [],
    error,
    isError,
    isFetching,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ['leads'],
    queryFn: () => base44.entities.LeadSubmission.list('-created_date', 5000),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.LeadSubmission.update(id, data),
    onMutate: async ({ id, data }) => {
      await queryClient.cancelQueries({ queryKey: ['leads'] });
      const previousLeads = queryClient.getQueryData(['leads']);

      queryClient.setQueryData(['leads'], (current = []) =>
        current.map((lead) => (lead.id === id ? { ...lead, ...data } : lead)),
      );

      return { previousLeads };
    },
    onError: (_error, _variables, context) => {
      if (context?.previousLeads) {
        queryClient.setQueryData(['leads'], context.previousLeads);
      }
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: ['leads'] }),
  });

  const updateStatus = (lead, status) => {
    if (status === (lead.status || 'new')) return;
    updateMutation.mutate({ id: lead.id, data: { status } });
  };

  return (
    <>
      <SEO title={LEADS_TITLE} description={LEADS_DESC} noIndex />
      <a className="leads-skip" href="#leads-content">
        Skip to lead submissions
      </a>

      <main id="leads-content" className="leads-shell">
        <header className="leads-header">
          <a className="leads-brand" href="/" aria-label="Operator.ink home">
            <img src="/operator-wordmark.png" alt="Operator.ink" />
          </a>
          <div className="leads-header__copy">
            <p className="leads-header__context">Private workspace</p>
            <h1>Lead submissions</h1>
            <p>Review incoming briefs, attachments, and follow-up status.</p>
          </div>
          {!isLoading && !isError && (
            <p className="leads-header__count" aria-live="polite">
              <strong>{leads.length}</strong>{' '}
              {leads.length === 1 ? 'submission' : 'submissions'}
            </p>
          )}
        </header>

        {isLoading && (
          <div className="leads-loading" role="status" aria-live="polite">
            <span className="leads-loading__mark" aria-hidden="true" />
            <p>Loading lead submissions…</p>
          </div>
        )}

        {isError && (
          <section className="leads-error" role="alert">
            <p className="leads-error__eyebrow">The records did not load.</p>
            <h2>Lead submissions are temporarily unavailable.</h2>
            <p>
              Confirm that this account has access, then try the request again.
              {error?.message ? ' The underlying service returned an error.' : ''}
            </p>
            <button
              type="button"
              className="leads-error__retry"
              onClick={() => refetch()}
              disabled={isFetching}
            >
              <RefreshCw aria-hidden="true" />
              {isFetching ? 'Trying again…' : 'Try again'}
            </button>
          </section>
        )}

        {!isLoading && !isError && leads.length === 0 && (
          <section className="leads-empty">
            <h2>No submissions yet.</h2>
            <p>New project briefs will appear here after they are submitted.</p>
          </section>
        )}

        {!isLoading && !isError && leads.length > 0 && (
          <section className="leads-register" aria-label="Lead submission register">
            <div className="leads-register__head" aria-hidden="true">
              <span>Contact</span>
              <span>Service</span>
              <span>Received</span>
              <span>Status</span>
            </div>

            <div className="leads-list" role="list">
              {leads.map((lead, index) => {
                const expanded = expandedId === lead.id;
                const panelId = `lead-panel-${index}`;
                const triggerId = `lead-trigger-${index}`;
                const receivedDate = toDate(lead.created_date);
                const statusUpdateFailed =
                  updateMutation.isError && updateMutation.variables?.id === lead.id;
                const statusUpdatePending =
                  updateMutation.isPending && updateMutation.variables?.id === lead.id;
                const statusUpdateSaved =
                  updateMutation.isSuccess && updateMutation.variables?.id === lead.id;

                return (
                  <article
                    key={lead.id}
                    className={`leads-record${expanded ? ' is-expanded' : ''}`}
                    role="listitem"
                  >
                    <div className="leads-row">
                      <button
                        id={triggerId}
                        type="button"
                        className="leads-row__disclosure"
                        onClick={() => setExpandedId(expanded ? null : lead.id)}
                        aria-expanded={expanded}
                        aria-controls={panelId}
                      >
                        <span className="leads-row__identity">
                          <strong>{lead.client_name || 'Unnamed contact'}</strong>
                          {lead.company && <span>{lead.company}</span>}
                        </span>
                        <ChevronDown aria-hidden="true" className="leads-row__chevron" />
                      </button>

                      <p className="leads-row__service">
                        {SERVICE_LABELS[lead.service] || lead.service || 'Not specified'}
                      </p>

                      <p className="leads-row__received">
                        <span className="leads-row__mobile-label">Received</span>
                        {receivedDate ? (
                          <time dateTime={receivedDate.toISOString()}>
                            {formatDate(lead.created_date)}
                          </time>
                        ) : (
                          'Unavailable'
                        )}
                        {lead.file_urls?.length > 0 && (
                          <span
                            className="leads-row__attachment-count"
                            aria-label={`${lead.file_urls.length} ${
                              lead.file_urls.length === 1 ? 'attachment' : 'attachments'
                            }`}
                          >
                            <Paperclip aria-hidden="true" />
                            {lead.file_urls.length}
                          </span>
                        )}
                      </p>

                      <div className="leads-row__status">
                        <label htmlFor={`lead-status-${index}`}>Status</label>
                        <select
                          id={`lead-status-${index}`}
                          value={lead.status || 'new'}
                          onChange={(event) => updateStatus(lead, event.target.value)}
                          disabled={updateMutation.isPending}
                          aria-label={`Status for ${lead.client_name || 'unnamed contact'}`}
                          aria-describedby={
                            statusUpdateFailed ? `lead-status-error-${index}` : undefined
                          }
                        >
                          {STATUS_OPTIONS.map((option) => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="leads-row__feedback" aria-live="polite">
                      {statusUpdatePending && <p>Saving status…</p>}
                      {statusUpdateSaved && <p>Status saved.</p>}
                      {statusUpdateFailed && (
                        <p id={`lead-status-error-${index}`} role="alert">
                          The status was not saved.{' '}
                          <button
                            type="button"
                            onClick={() => updateMutation.mutate(updateMutation.variables)}
                          >
                            Try again
                          </button>
                        </p>
                      )}
                    </div>

                    {expanded && (
                      <LeadDetails
                        lead={lead}
                        panelId={panelId}
                        triggerId={triggerId}
                      />
                    )}
                  </article>
                );
              })}
            </div>
          </section>
        )}
      </main>
    </>
  );
}
