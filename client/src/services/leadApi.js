const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api';

async function postJson(endpoint, body) {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  const payload = await res.json().catch(() => ({}));
  if (!res.ok || !payload.success) {
    throw new Error(payload.message || `Request failed (${res.status})`);
  }
  return payload;
}

/**
 * Registers a free website audit or strategy consultation lead.
 */
export function submitAuditLead(formData) {
  return postJson('/audit', formData);
}

/**
 * Subscribes a visitor email to the Performance Pulse newsletter.
 */
export function subscribeNewsletter(email) {
  return postJson('/newsletter', { email });
}

/**
 * Registers a student or learner for the Training & Internship early access waitlist.
 */
export function submitTrainingWaitlist(formData) {
  return postJson('/training-waitlist', formData);
}
