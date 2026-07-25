import { createClientFromRequest } from 'npm:@base44/sdk@0.8.40';

const json = (body: object, status = 200) => Response.json(body, {
  status,
  headers: {
    'Cache-Control': 'no-store, private',
    'X-Content-Type-Options': 'nosniff',
  },
});

function getBearerToken(req: Request) {
  const header = req.headers.get('authorization') || '';
  return header.startsWith('Bearer ') ? header.slice(7).trim() : '';
}

Deno.serve(async (req) => {
  const expectedToken = Deno.env.get('TENANT_CONFIG_SERVICE_KEY');

  if (!expectedToken || getBearerToken(req) !== expectedToken) {
    return json({ ok: false, error: 'Unauthorized' }, 401);
  }

  try {
    const { phoneNumber, tenantId } = await req.json();
    if (!phoneNumber && !tenantId) {
      return json({ ok: false, error: 'phoneNumber or tenantId required' }, 400);
    }

    const base44 = createClientFromRequest(req);
    const skills = await base44.asServiceRole.entities.ActivatedSkill.list();

    let match = null;
    for (const skill of skills) {
      if (skill.skill_slug !== 'ai-receptionist') continue;
      let config = {};
      try {
        config = typeof skill.config === 'string' ? JSON.parse(skill.config || '{}') : (skill.config || {});
      } catch {
        continue;
      }

      if (
        (phoneNumber && config.twilio_phone_number === phoneNumber) ||
        (tenantId && skill.customer_id === tenantId)
      ) {
        match = { skill, config };
        break;
      }
    }

    if (!match) return json({ ok: false, error: 'Tenant not found' }, 404);

    // This secret-bearing payload is service-to-service only. The endpoint rejects
    // all requests that do not carry the configured service authorization token.
    return json({
      ok: true,
      tenant: {
        id: match.skill.customer_id || match.skill.id,
        skillId: match.skill.id,
        phone: match.config.twilio_phone_number || phoneNumber,
        agent: 'operator-ink',
        persona: match.config._persona || null,
        telegram_bot_token: match.config.telegram_bot_token || null,
        telegram_chat_id: match.config.telegram_chat_id || null,
        voice: 'Polly.Joanna',
        status: match.skill.status,
      },
    });
  } catch {
    return json({ ok: false, error: 'Request failed' }, 500);
  }
});
