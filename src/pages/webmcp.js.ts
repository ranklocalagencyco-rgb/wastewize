/**
 * WebMCP tool registration — served as a single cached static file at /webmcp.js.
 *
 * Chrome's WebMCP origin trial (token delivered via the Origin-Trial header in
 * vercel.json) exposes `navigator.modelContext`, letting in-browser AI agents
 * call tools the site registers. Services and coverage data are baked in at
 * build time from src/data so the script never drifts from the site content.
 */
import type { APIRoute } from 'astro';
import { services } from '../data/services';
import { areas } from '../data/areas';

const SITE = 'https://wastewize.co.uk';
const WA_NUMBER = '447498363345';

const serviceData = services.map((s) => ({
  id: s.id,
  title: s.title,
  category: s.catLabel,
  description: s.shortDesc,
  url: `${SITE}${s.href}`,
}));

const areaData = areas.map((a) => ({
  name: a.name,
  region: a.region,
  url: `${SITE}/areas/${a.slug}`,
  towns: a.towns,
}));

const js = `(function () {
  if (!('modelContext' in navigator)) return;

  var SERVICES = ${JSON.stringify(serviceData)};
  var AREAS = ${JSON.stringify(areaData)};
  var WA = '${WA_NUMBER}';

  function text(t) { return { content: [{ type: 'text', text: t }] }; }

  function findCoverage(location) {
    var q = String(location || '').toLowerCase().trim();
    if (!q) return null;
    for (var i = 0; i < AREAS.length; i++) {
      var a = AREAS[i];
      if (a.name.toLowerCase().indexOf(q) !== -1 || q.indexOf(a.name.toLowerCase()) !== -1) {
        return { area: a, town: null };
      }
      for (var j = 0; j < a.towns.length; j++) {
        var t = a.towns[j].toLowerCase();
        if (t === q || t.indexOf(q) !== -1 || q.indexOf(t) !== -1) {
          return { area: a, town: a.towns[j] };
        }
      }
    }
    return null;
  }

  navigator.modelContext.provideContext({
    tools: [
      {
        name: 'list-services',
        description: 'List all waste removal and clearance services offered by WasteWize UK, with starting prices and links to each service page.',
        inputSchema: { type: 'object', properties: {} },
        async execute() {
          return text('WasteWize UK services (EA-registered, 99% landfill diversion):\\n' +
            SERVICES.map(function (s) {
              return '- ' + s.title + ' (' + s.category + '): ' + s.description + ' More: ' + s.url;
            }).join('\\n'));
        },
      },
      {
        name: 'check-coverage',
        description: 'Check whether WasteWize UK covers a given town, borough, or area in London and the Home Counties. Input a place name, e.g. "Wembley" or "Surrey".',
        inputSchema: {
          type: 'object',
          properties: {
            location: { type: 'string', description: 'Town, borough, or area name to check' },
          },
          required: ['location'],
        },
        async execute(args) {
          var hit = findCoverage(args.location);
          if (hit) {
            return text('Yes — WasteWize UK covers ' + (hit.town || hit.area.name) +
              ' (part of the ' + hit.area.name + ' service area, ' + hit.area.region + '). ' +
              'Area details: ' + hit.area.url);
          }
          return text('"' + args.location + '" is not in the listed coverage areas. WasteWize covers London and the Home Counties — full list: ' +
            AREAS.map(function (a) { return a.name; }).join(', ') +
            '. See ${SITE}/areas or contact WasteWize to confirm: ${SITE}/contact');
        },
      },
      {
        name: 'get-quote',
        description: 'Get contact options for a free waste removal quote from WasteWize UK, including a prefilled WhatsApp link and phone number. Optionally pass the customer location and service needed.',
        inputSchema: {
          type: 'object',
          properties: {
            location: { type: 'string', description: 'Customer town or area (optional)' },
            service: { type: 'string', description: 'Service needed, e.g. "house clearance" (optional)' },
          },
        },
        async execute(args) {
          var loc = args && args.location ? args.location : 'London';
          var svc = args && args.service ? args.service : 'waste removal';
          var msg = encodeURIComponent("Hi WasteWize, I'm in " + loc + " and I'd like a quote for " + svc + '.');
          return text('To get a free quote from WasteWize UK:\\n' +
            '- WhatsApp (fastest): https://wa.me/' + WA + '?text=' + msg + '\\n' +
            '- Phone: +44 7498 363345\\n' +
            '- Contact form: ${SITE}/contact\\n' +
            'Quotes are free, with same-week availability across London and the Home Counties.');
        },
      },
    ],
  });
})();
`;

export const GET: APIRoute = () =>
  new Response(js, {
    headers: { 'Content-Type': 'text/javascript; charset=utf-8' },
  });
