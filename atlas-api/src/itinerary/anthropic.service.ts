import Anthropic from '@anthropic-ai/sdk';
import { Injectable, Logger } from '@nestjs/common';
import { INTERESTS, TRAVELERS, getCuratedTrip } from './itinerary.data';
import type { GenerateRequest, TripPlan } from './itinerary.types';

/* The JSON schema the model is constrained to. Mirrors TripPlan minus the
   server-managed fields (key / source). Structured-output rules: every object
   sets additionalProperties:false, and only truly-required keys are listed. */
const STOP_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  properties: {
    id: { type: 'string', description: 'stable slug, e.g. d1-2' },
    time: { type: 'string', description: '24h clock, e.g. 14:00' },
    period: { type: 'string', enum: ['Morning', 'Afternoon', 'Evening'] },
    type: {
      type: 'string',
      enum: ['eat', 'see', 'stay', 'move', 'rest', 'do'],
    },
    title: { type: 'string' },
    area: { type: 'string', description: 'neighbourhood or district' },
    dur: { type: 'string', description: 'duration, e.g. "2 hr · on foot"' },
    price: { type: 'string', enum: ['€', '€€', '€€€', ''] },
    blurb: { type: 'string', description: 'one editorial sentence' },
    detail: {
      type: 'string',
      description: 'two or three sentences of practical advice',
    },
  },
  required: [
    'id',
    'time',
    'period',
    'type',
    'title',
    'area',
    'dur',
    'blurb',
    'detail',
  ],
};

const TRIP_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  properties: {
    label: { type: 'string', description: 'City, Country' },
    city: { type: 'string' },
    coords: { type: 'string', description: 'e.g. "N 38.72° · W 9.13°"' },
    caption: { type: 'string', description: 'editorial photo caption' },
    intro: {
      type: 'string',
      description: 'continues "N days on foot through…" — no leading number',
    },
    places: { type: 'integer' },
    stay: {
      type: 'object',
      additionalProperties: false,
      properties: {
        name: { type: 'string' },
        kind: {
          type: 'string',
          description: 'e.g. "Boutique hotel · Old Town"',
        },
        blurb: { type: 'string' },
        detail: { type: 'string' },
        nights: { type: 'string', description: 'e.g. "4 nights"' },
        price: { type: 'string', enum: ['€', '€€', '€€€'] },
        area: { type: 'string' },
        tag: { type: 'string', description: 'short label, e.g. "Your base"' },
      },
      required: [
        'name',
        'kind',
        'blurb',
        'detail',
        'nights',
        'price',
        'area',
        'tag',
      ],
    },
    days: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        properties: {
          n: { type: 'integer' },
          dow: { type: 'string', description: 'Mon, Tue, …' },
          title: { type: 'string' },
          summary: { type: 'string', description: 'one italic editorial line' },
          items: { type: 'array', items: STOP_SCHEMA },
        },
        required: ['n', 'dow', 'title', 'summary', 'items'],
      },
    },
    tables: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        properties: {
          name: { type: 'string' },
          area: { type: 'string' },
          note: { type: 'string', description: 'why / when to book' },
        },
        required: ['name', 'area', 'note'],
      },
    },
  },
  required: [
    'label',
    'city',
    'coords',
    'caption',
    'intro',
    'places',
    'stay',
    'days',
    'tables',
  ],
};

const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

@Injectable()
export class AnthropicService {
  private readonly logger = new Logger(AnthropicService.name);
  private readonly client: Anthropic | null;
  readonly enabled: boolean;

  constructor() {
    const apiKey = process.env.ANTHROPIC_API_KEY;
    this.enabled = !!apiKey;
    this.client = this.enabled ? new Anthropic() : null;
    if (!this.enabled) {
      this.logger.warn(
        'ANTHROPIC_API_KEY not set — itinerary generation will use the curated fallback set.',
      );
    }
  }

  /** Compose a fresh itinerary with Claude. Throws if the API is unavailable
      or the response is unusable; the caller falls back to curated data. */
  async compose(req: GenerateRequest): Promise<TripPlan> {
    if (!this.client) throw new Error('Anthropic API not configured');

    const dayList = this.dayList(req.arrive, req.depart);
    const example = getCuratedTrip(req.destination);

    const interestLabels = req.prefs.interests
      .map((id) => INTERESTS.find((i) => i.id === id)?.label)
      .filter(Boolean)
      .join(', ');
    const travelerLabel =
      TRAVELERS.find((t) => t.id === req.prefs.whosComing)?.label ??
      'travellers';

    const system = [
      'You are Atlas — an AI itinerary editor with the voice of a warm, exacting travel-magazine writer.',
      'You compose day-by-day city itineraries that read like an editorial feature: specific, sensory, and practical.',
      'Every stop names a real, well-known place in the destination. Use real neighbourhoods, real restaurants, real sights.',
      'Tone: warm and literate but never florid. "blurb" is a single evocative sentence; "detail" is two to three sentences of concrete, useful advice (how to book, when to go, what to order).',
      'Structure each day Morning → Afternoon → Evening with believable times. Days usually hold 4–5 stops, always including at least one "eat".',
      'The first stop of day 1 should be checking into the recommended stay (type "stay").',
    ].join(' ');

    const user = [
      `Compose an itinerary for ${req.destination}.`,
      `Trip length: ${dayList.length} day(s). Produce exactly ${dayList.length} day object(s) with n and dow set as follows: ${dayList
        .map((d) => `day ${d.n} = ${d.dow}`)
        .join(', ')}.`,
      `Travelling as: ${travelerLabel}${req.prefs.count > 1 ? ` (party of ${req.prefs.count})` : ''}.`,
      interestLabels
        ? `Lean the days toward these interests: ${interestLabels}.`
        : 'No strong interest preferences — keep it well-rounded.',
      req.dream?.trim() ? `The traveller's note: "${req.dream.trim()}".` : '',
      `"tables" should list 2–3 restaurants from the plan that are worth reserving ahead.`,
      `For reference, here is the house style for a different city (do NOT copy its content, only its shape and tone):`,
      JSON.stringify({ stay: example.stay, day: example.days[0] }),
    ]
      .filter(Boolean)
      .join('\n');

    const response = await this.client.messages.create({
      model: 'claude-opus-4-8',
      max_tokens: 16000,
      thinking: { type: 'adaptive' },
      output_config: {
        effort: 'medium',
        format: { type: 'json_schema', schema: TRIP_SCHEMA },
      },
      system,
      messages: [{ role: 'user', content: user }],
    });

    if (response.stop_reason === 'refusal') {
      throw new Error('Model refused the itinerary request');
    }
    if (response.stop_reason === 'max_tokens') {
      throw new Error('Itinerary response was truncated');
    }

    const text = response.content.find((b) => b.type === 'text');
    if (!text || text.type !== 'text')
      throw new Error('No structured itinerary returned');

    const parsed = JSON.parse(text.text) as Omit<TripPlan, 'key' | 'source'>;
    return {
      ...parsed,
      key: this.slug(parsed.city || req.destination),
      source: 'ai',
    };
  }

  private slug(s: string): string {
    return s
      .toLowerCase()
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
  }

  /** Build the [{n, dow}] list from arrival/departure dates (inclusive),
      clamped to a sensible 1–7 day range. */
  private dayList(
    arrive: string,
    depart: string,
  ): { n: number; dow: string }[] {
    const a = new Date(`${arrive}T00:00:00`);
    const d = new Date(`${depart}T00:00:00`);
    let count = 4;
    if (!isNaN(a.getTime()) && !isNaN(d.getTime())) {
      const nights = Math.round((d.getTime() - a.getTime()) / 86400000);
      count = Math.min(7, Math.max(1, nights + 1));
    }
    const start = isNaN(a.getTime()) ? new Date('2026-06-11T00:00:00') : a;
    return Array.from({ length: count }, (_, i) => {
      const day = new Date(start.getTime() + i * 86400000);
      return { n: i + 1, dow: DOW[day.getDay()] };
    });
  }
}
