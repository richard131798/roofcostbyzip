import type { McpToolDef } from '@mf/core/mcp';
import { SITE } from '../config/site';
import {
  ROOF_MATERIALS,
  US_STATE_INDEX,
  calculateRoofEstimate,
  lookupStateByZip,
} from '../data/roof-data';

export const SITE_MCP_QUERIES: string[] = [
  'Estimate 2026 US roof replacement cost for a 5-digit ZIP code, footprint, pitch, and material',
  'Look up the RSMeans regional roofing labor index and average permit fee for any US state',
  'Compare 2026 installed cost per square, lifespan, wind rating, and ROI across US roofing materials',
];

export const SITE_MCP_TOOLS: McpToolDef[] = [
  {
    name: 'estimate_roof_cost_by_zip',
    description:
      'Calculate a 2026 itemized US roof replacement cost estimate (Low, Typical, High, Squares, Materials, Regional Labor, Tear-Off, Permits) for any 5-digit US ZIP code.',
    inputSchema: {
      type: 'object',
      properties: {
        zip: { type: 'string', description: '5-digit US ZIP code (e.g. "33101", "75201", "90210")' },
        sqft: { type: 'number', description: 'Home roofed footprint in sq ft (1000 to 4500, default 2000)' },
        stories: { type: 'number', description: 'Number of stories: 1, 2, or 3 (default 1)' },
        pitch: { type: 'string', description: 'Roof pitch: "4", "6", "9", or "12" (default "6")' },
        material: {
          type: 'string',
          description: 'Roofing material: "asphalt", "metal", "tile", "cedar", or "tpo" (default "asphalt")',
        },
        layers: { type: 'number', description: 'Existing tear-off layers: 1 or 2 (default 1)' },
      },
      required: ['zip'],
    },
    handler: async (args: Record<string, unknown>) => {
      const zip = String(args.zip || '33101').replace(/\D/g, '').slice(0, 5) || '33101';
      const sqft = Number(args.sqft) || 2000;
      const stories = (Number(args.stories) === 3 ? 3 : Number(args.stories) === 2 ? 2 : 1) as 1 | 2 | 3;
      const rawPitch = String(args.pitch || '6').replace('/12', '');
      const pitchId = (['4', '6', '9', '12'].includes(rawPitch) ? rawPitch : '6') as '4' | '6' | '9' | '12';
      const rawMat = String(args.material || 'asphalt').toLowerCase();
      const materialId = (['asphalt', 'metal', 'tile', 'cedar', 'tpo'].includes(rawMat)
        ? rawMat
        : 'asphalt') as 'asphalt' | 'metal' | 'tile' | 'cedar' | 'tpo';
      const layers = (Number(args.layers) === 2 ? 2 : 1) as 1 | 2;

      const res = calculateRoofEstimate({ zip, sqft, stories, pitchId, materialId, layers });
      return {
        zip,
        state: `${res.state.name} (${res.state.code})`,
        laborIndex: res.state.laborIndex,
        material: res.material.name,
        pitch: res.pitch.label,
        squares: res.squares,
        estimateUsd: {
          low: res.lowTotal,
          typical: res.typicalTotal,
          high: res.highTotal,
          costPerSquare: res.costPerSquare,
        },
        itemizedUsd: {
          materials: res.materialsCost,
          labor: res.laborCost,
          tearOffAndDisposal: res.tearOffCost,
          permitsAndUnderlayment: res.permitAndUnderlayment,
        },
        calculatorUrl: `${SITE.url}/calculator/?zip=${zip}&sqft=${sqft}&material=${materialId}&pitch=${pitchId}`,
      };
    },
  },
  {
    name: 'lookup_state_roof_index',
    description:
      'Look up the 2026 RSMeans-calibrated regional roofing labor multiplier, average permit cost, and climate zone for any US state by 2-letter code, state name, or ZIP code.',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'US state name, 2-letter code (e.g. "FL", "Texas"), or 5-digit ZIP' },
      },
      required: ['query'],
    },
    handler: async (args: Record<string, unknown>) => {
      const q = String(args.query || '').trim();
      let found = /^\d{3,5}$/.test(q) ? lookupStateByZip(q) : undefined;
      if (!found) {
        const lower = q.toLowerCase();
        found = US_STATE_INDEX.find(
          (s) => s.code.toLowerCase() === lower || s.name.toLowerCase() === lower || s.slug.includes(lower)
        );
      }
      if (!found) {
        return { error: 'State not found. Pass a valid 2-letter US state code, state name, or 5-digit ZIP.' };
      }
      const sample = calculateRoofEstimate({
        zip: found.sampleZip,
        sqft: 2000,
        stories: 1,
        pitchId: '6',
        materialId: 'asphalt',
        layers: 1,
      });
      return {
        state: found.name,
        code: found.code,
        laborIndex: found.laborIndex,
        avgPermitUsd: found.avgPermitUsd,
        climateZone: found.climateZone,
        benchmark2000SqftAsphaltUsd: sample.typicalTotal,
        pageUrl: found.featured ? `${SITE.url}/states/${found.slug}/` : `${SITE.url}/states/`,
      };
    },
  },
  {
    name: 'compare_roofing_materials',
    description:
      'Compare 2026 US roofing materials (Architectural Shingles, Standing Seam Metal, Clay Tile, Cedar Shake, TPO Flat) by cost per square, lifespan, wind/hail ratings, weight, and resale ROI.',
    inputSchema: {
      type: 'object',
      properties: {},
    },
    handler: async () => {
      return {
        materials: ROOF_MATERIALS.map((m) => ({
          id: m.id,
          name: m.name,
          materialPerSquareUsd: m.materialPerSq,
          baselineLaborPerSquareUsd: m.laborPerSq,
          lifespanYears: m.lifespanYears,
          windRatingMph: m.windRatingMph,
          hailRating: m.hailRating,
          weightPerSquareLbs: m.weightPerSqLbs,
          roiRecoupPct: m.roiRecoupPct,
          bestFor: m.bestFor,
          detailUrl: `${SITE.url}/materials/${m.slug}/`,
        })),
      };
    },
  },
];
