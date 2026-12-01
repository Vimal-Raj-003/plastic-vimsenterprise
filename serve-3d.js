const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = Number(process.env.PORT) || 4500;
const BASE_DIR = __dirname;
const ENQUIRIES_FILE = path.join(BASE_DIR, 'enquiries.json');
const CATALOG_OVERRIDES_FILE = path.join(BASE_DIR, 'catalog-overrides.json');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.zip': 'application/zip'
};

// Complete 26-Grade Polymer & Elastomer Catalog synchronized 1:1 with frontend app.js
const POLYMER_CATALOG = [
  { id: 'pp-homo', name: 'Polypropylene (PP)', family: 'Commodity Thermoplastic', grade: 'Homopolymer & Copolymer Injection/Raffia (MFI 3–25 g/10m)', color: 'Natural Virgin White', priceStatus: '₹118 / kg', density: '0.90–0.91 g/cm³', applications: ['Automotive interior trim', 'Rigid packaging & caps', 'Medical & appliance moldings'] },
  { id: 'hdpe-cobalt', name: 'High-Density Polyethylene (HDPE)', family: 'Commodity Thermoplastic', grade: 'HMW Blow, Injection & Pressure Pipe Grade (MFI 0.3–20 g/10m)', color: 'Natural Translucent / Masterbatch', priceStatus: '₹124 / kg', density: '0.94–0.96 g/cm³', applications: ['20L–200L chemical blow drums & jerricans', 'Industrial crates', 'PE100 pressure pipes'] },
  { id: 'ldpe-film', name: 'Low-Density Polyethylene (LDPE)', family: 'Commodity Thermoplastic', grade: 'Flexible Film, Squeeze & Cable Grade (MFI 0.5–12 g/10m)', color: 'Translucent Natural', priceStatus: '₹122 / kg', density: '0.91–0.93 g/cm³', applications: ['Squeeze bottles & closures', 'Protective liners', 'Wire & cable jacketing'] },
  { id: 'lldpe-roto', name: 'Linear Low-Density PE (LLDPE)', family: 'Commodity Rotational Resin', grade: 'UV-8 Stabilized 35-Mesh Roto Moulding Powder (MFI 3.5–6.0 g/10m)', color: 'Natural White Powder', priceStatus: '₹128 / kg', density: '0.91–0.94 g/cm³', applications: ['Seamless rotational water storage tanks', 'Chemical dosing tanks', 'Marine & agricultural bins'] },
  { id: 'pvc-rigid', name: 'Polyvinyl Chloride (uPVC / Flex)', family: 'Commodity Thermoplastic', grade: 'Rigid Conduit, Fitting & Flexible Compound (K-Value 58–67)', color: 'Industrial Grey / Natural', priceStatus: '₹108 / kg', density: '1.35–1.45 g/cm³', applications: ['High-pressure pipe fittings', 'UL94 V-0 electrical conduit', 'Industrial profiles'] },
  { id: 'pet-clear', name: 'PET Polyester Granules', family: 'Commodity Thermoplastic', grade: 'Optical Preform & Stretch Blow Grade (IV 0.78–0.84 dL/g)', color: 'Crystal Clear', priceStatus: '₹114 / kg', density: '1.33–1.38 g/cm³', applications: ['Stretch-blown beverage bottles', 'FDA food jars', 'Optical blister packaging'] },
  { id: 'ps-hips', name: 'Polystyrene (GPPS & HIPS)', family: 'Commodity Thermoplastic', grade: 'Crystal Clear GPPS & High-Impact HIPS (MFI 4–18 g/10m)', color: 'Crystal Clear / Natural White', priceStatus: '₹132 / kg', density: '1.04–1.06 g/cm³', applications: ['Refrigerator liners', 'Diagnostic labware', 'Rigid protective trays'] },
  { id: 'abs-hi', name: 'ABS Engineering Resin', family: 'Engineering Thermoplastic', grade: 'High-Gloss & Flame-Retardant Molding (MFI 12–28 g/10m)', color: 'Natural Ivory / Custom Match', priceStatus: '₹152 / kg', density: '1.04–1.06 g/cm³', applications: ['Automotive fascia & grilles', 'Appliance housings', 'Electronic enclosures'] },
  { id: 'pc-optical', name: 'Polycarbonate (PC)', family: 'Engineering Thermoplastic', grade: 'High-Impact Optical & UL94-V0 Grade (MFI 6–22 g/10m)', color: 'Water-Clear Optical', priceStatus: '₹210 / kg', density: '1.20–1.22 g/cm³', applications: ['Automotive headlamp lenses', 'Switchgear covers', 'Medical safety shields'] },
  { id: 'pa6-eng', name: 'Polyamide 6 (Nylon 6)', family: 'Engineering Thermoplastic', grade: 'Unfilled & 30% Glass-Filled Gear Grade (RV 2.4–3.2)', color: 'Natural Ivory', priceStatus: '₹185 / kg', density: '1.13–1.35 g/cm³', applications: ['Dynamic spur & helical gears', 'Power tool housings', 'Wear bushings'] },
  { id: 'pa66-thermal', name: 'Polyamide 66 (Nylon 66)', family: 'Engineering Thermoplastic', grade: 'Heat-Stabilized Structural & GF30 Grade (RV 2.6–3.0)', color: 'Natural Off-White', priceStatus: '₹195 / kg', density: '1.14–1.37 g/cm³', applications: ['Radiator end tanks', 'Under-hood engine mounts', 'High-voltage connectors'] },
  { id: 'pom-acetal', name: 'Polyoxymethylene (POM / Acetal)', family: 'Engineering Thermoplastic', grade: 'Low-Friction Precision Gear Copolymer (MFI 9–27 g/10m)', color: 'Opaque Natural White', priceStatus: '₹205 / kg', density: '1.41–1.42 g/cm³', applications: ['Precision helical & worm gears', 'Fuel pump impellers', 'Zero-backlash bearings'] },
  { id: 'pbt-elec', name: 'Polybutylene Terephthalate (PBT)', family: 'Engineering Thermoplastic', grade: 'Dielectric Connector & UL94-V0 Grade (MFI 15–45 g/10m)', color: 'Natural White', priceStatus: '₹198 / kg', density: '1.31–1.53 g/cm³', applications: ['EV sensor housings', 'Relay bobbins', 'Ignition coil housings'] },
  { id: 'pmma-acrylic', name: 'Acrylic (PMMA)', family: 'Engineering Thermoplastic', grade: '92% Light-Transmission UV Optical Grade (MFI 2–15 g/10m)', color: 'Optical Crystal Clear', priceStatus: '₹188 / kg', density: '1.18–1.19 g/cm³', applications: ['Automotive tail lamps', 'LED light guides', 'Instrument clusters'] },
  { id: 'asa-san', name: 'ASA Weatherable Engineering Resin', family: 'Engineering Thermoplastic', grade: 'Outdoor UV-Resistant Exterior Grade (MFI 8–20 g/10m)', color: 'Natural Off-White', priceStatus: '₹174 / kg', density: '1.07–1.08 g/cm³', applications: ['Exterior mirror housings', 'Solar junction enclosures', 'Roofing profiles'] },
  { id: 'peek-hp', name: 'PEEK High-Temp Polymer', family: 'High-Performance Polymer', grade: 'Aerospace 250°C Continuous Structural Grade (MFI 14 g/10m @ 400°C)', color: 'Natural Warm Beige / Tan', priceStatus: '₹5,400 / kg', density: '1.30–1.32 g/cm³', applications: ['Aerospace structural brackets', 'Downhole oilfield seals', 'Sterilizable medical implants'] },
  { id: 'ptfe-teflon', name: 'PTFE Fluoropolymer', family: 'High-Performance Polymer', grade: 'Compression Molding & Free-Sintering Granular Resin', color: 'Pure Opaque White', priceStatus: '₹1,150 / kg', density: '2.14–2.20 g/cm³', applications: ['Aggressive chemical valve seats', 'Cryogenic & PTFE flange gaskets', 'High-frequency insulators'] },
  { id: 'pps-gf40', name: 'Polyphenylene Sulfide (PPS GF40)', family: 'High-Performance Polymer', grade: '40% Glass-Fiber Under-Hood Grade (Zero Creep >200°C)', color: 'Natural Bone Ivory', priceStatus: '₹620 / kg', density: '1.64–1.67 g/cm³', applications: ['EV coolant pump impellers', 'Fuel rail manifolds', 'SMT precision sockets'] },
  { id: 'pei-ultem', name: 'Polyetherimide (PEI / Ultem)', family: 'High-Performance Polymer', grade: 'High-Dielectric 217°C Tg Thermal Grade (MFI 9–18 g/10m)', color: 'Transparent Golden Amber', priceStatus: '₹1,480 / kg', density: '1.27–1.28 g/cm³', applications: ['Aircraft cabin components', 'Autoclave surgical trays', '5G RF connectors'] },
  { id: 'tpu-elastomer', name: 'Thermoplastic Polyurethane (TPU)', family: 'Thermoplastic Elastomer', grade: 'Shore 75A–95A High-Abrasion Ester/Ether Grade', color: 'Translucent Natural', priceStatus: '₹265 / kg', density: '1.18–1.22 g/cm³', applications: ['Industrial caster wheels', 'Hydraulic hose jackets', 'Mining screen seals'] },
  { id: 'tpe-tpr', name: 'Thermoplastic Elastomer (TPE)', family: 'Thermoplastic Elastomer', grade: 'Shore 30A–85A Soft-Touch Overmolding Compound', color: 'Natural Matte / Black', priceStatus: '₹178 / kg', density: '0.92–1.12 g/cm³', applications: ['Two-shot power tool grips', 'Medical syringe plungers', 'Flexible grommets'] },
  { id: 'epdm-black', name: 'EPDM Rubber Compound', family: 'Vulcanized Industrial Elastomer', grade: 'Shore 70A Ozone, Weather & Steam Compression Grade (ASTM D2000)', color: 'Matte Carbon Black', priceStatus: '₹168 / kg', density: '1.12–1.18 g/cm³', applications: ['Bolted pipeline flange gaskets', 'Automotive weatherstrips', 'Steam & coolant seals'] },
  { id: 'nbr-elastomer', name: 'NBR Nitrile Elastomer', family: 'Vulcanized Industrial Elastomer', grade: 'Shore 70A Petroleum Oil & Hydraulic Seal Grade (ASTM D2000)', color: 'Graphite Carbon Black', priceStatus: '₹192 / kg', density: '1.18–1.24 g/cm³', applications: ['High-pressure hydraulic O-rings', 'Rotary shaft oil seals', 'Fuel pump diaphragms'] },
  { id: 'sbr-rubber', name: 'Styrene-Butadiene Rubber (SBR)', family: 'Vulcanized Industrial Elastomer', grade: 'Shore 65A High-Abrasion Mounting Compound', color: 'Matte Carbon Black', priceStatus: '₹154 / kg', density: '1.15–1.25 g/cm³', applications: ['Heavy machinery anti-vibration pads', 'Conveyor belting', 'Molded bumper stops'] },
  { id: 'silicone-vmq', name: 'Silicone Rubber (VMQ)', family: 'Specialty Elastomer', grade: 'Shore 50A–70A FDA & -60°C to +220°C Platinum-Cure Grade', color: 'Translucent Platinum / White', priceStatus: '₹390 / kg', density: '1.14–1.22 g/cm³', applications: ['Food & pharma sanitary gaskets', 'EV battery pack thermal seals', 'High-voltage boots'] },
  { id: 'fkm-viton', name: 'FKM Fluoroelastomer (Viton)', family: 'High-Performance Elastomer', grade: 'Shore 75A 230°C Sour-Fuel & Acid Compression Grade', color: 'Charcoal Fluorocarbon Black', priceStatus: '₹1,850 / kg', density: '1.80–1.90 g/cm³', applications: ['Aerospace turbine oil seals', 'Refinery acid valve O-rings', 'Turbocharger manifold seals'] }
];

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
      if (body.length > 1e6) reject(new Error('Payload too large'));
    });
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

function findBestGrade(q, activePolymerId) {
  const byId = id => POLYMER_CATALOG.find(p => p.id === id);

  // Direct resin code & application engineering lookup
  if (q.includes('peek')) return byId('peek-hp');
  if (q.includes('ptfe') || q.includes('teflon')) return byId('ptfe-teflon');
  if (q.includes('pps')) return byId('pps-gf40');
  if (q.includes('pei') || q.includes('ultem')) return byId('pei-ultem');
  if (q.includes('fkm') || q.includes('viton') || q.includes('230°c') || q.includes('acid seal')) return byId('fkm-viton');
  if (q.includes('silicone') || q.includes('vmq')) return byId('silicone-vmq');
  if (q.includes('sbr') || q.includes('vibration')) return byId('sbr-rubber');
  if (q.includes('nbr') || q.includes('nitrile') || q.includes('oil seal') || q.includes('fuel')) return byId('nbr-elastomer');
  if (q.includes('epdm') || q.includes('flange') || q.includes('gasket') || q.includes('weather') || q.includes(' rubber')) return byId('epdm-black');
  if (q.includes('tpu') || q.includes('caster')) return byId('tpu-elastomer');
  if (q.includes('tpe') || q.includes('tpr') || q.includes('soft-touch') || q.includes('overmold')) return byId('tpe-tpr');
  if (q.includes('lldpe') || q.includes('roto') || q.includes('water tank') || q.includes('storage tank')) return byId('lldpe-roto');
  if (q.includes('hdpe') || q.includes('drum') || q.includes('200l') || q.includes('jerrican') || q.includes('blow')) return byId('hdpe-cobalt');
  if (q.includes('ldpe') || q.includes('squeeze')) return byId('ldpe-film');
  if (q.includes('pom') || q.includes('acetal') || q.includes('gear')) return byId('pom-acetal');
  if (q.includes('pa66') || q.includes('nylon 66') || q.includes('radiator')) return byId('pa66-thermal');
  if (q.includes('pa6') || q.includes('nylon')) return byId('pa6-eng');
  if (q.includes('pbt') || q.includes('connector')) return byId('pbt-elec');
  if (q.includes('pmma') || q.includes('acrylic') || q.includes('tail lamp')) return byId('pmma-acrylic');
  if (q.includes('asa') || q.includes('outdoor')) return byId('asa-san');
  if (q.includes('polycarbonate') || /\bpc\b/.test(q) || q.includes('headlamp')) return byId('pc-optical');
  if (q.includes('abs')) return byId('abs-hi');
  if (q.includes('pet') || q.includes('bottle') || q.includes('preform')) return byId('pet-clear');
  if (q.includes('pvc') || q.includes('conduit')) return byId('pvc-rigid');
  if (q.includes('hips') || q.includes('gpps') || q.includes('polystyrene')) return byId('ps-hips');
  if (q.includes('polypropylene') || /\bpp\b/.test(q)) return byId('pp-homo');

  return byId(activePolymerId) || POLYMER_CATALOG[0];
}

function buildChatbotReply(message, activePolymerId) {
  const q = String(message || '').toLowerCase().trim();
  const matchedProduct = findBestGrade(q, activePolymerId);

  if (q.includes('iso') || q.includes('certif') || q.includes('rohs') || q.includes('reach') || q.includes('fda') || q.includes('iatf') || q.includes('astm')) {
    return {
      reply: `Every commercial lot from **Plastic** ships with signed QC & compliance records:\n• **Quality Systems:** ISO 9001:2015 & IATF 16949:2016 (Level-3 PPAP)\n• **Regulatory:** RoHS 3, REACH SVHC & FDA 21 CFR 177.1520\n• **Batch Lab COA:** ASTM D1238 MFI, ASTM D792 Density, Tensile & Shore Durometer`,
      suggestedAction: 'open-enquiry',
      productContext: matchedProduct
    };
  }

  if (q.includes('contact') || q.includes('team') || q.includes('phone') || q.includes('whatsapp') || q.includes('email')) {
    return {
      reply: `**Plastic Technical Sales Desk**\n• **Phone:** +91 44 4812 9400\n• **WhatsApp:** +91 98400 72190\n• **Email:** sales@plasticpolymers.com\n• **Plant:** Plot 42, SIPCOT Industrial Corridor, Chennai`,
      suggestedAction: 'open-enquiry',
      productContext: matchedProduct
    };
  }

  if (q.includes('injection moulding resins') || (q.includes('injection') && q.includes('resin'))) {
    return {
      reply: `Top **Injection Moulding** grades stocked in Chennai:\n• **Commodity:** PP (₹118/kg), HDPE (₹124/kg), GPPS/HIPS (₹132/kg)\n• **Engineering:** ABS (₹152/kg), PA6 (₹185/kg), PA66 (₹195/kg), POM Gear Grade (₹205/kg), PC (₹210/kg)\n• **High-Temp:** PPS GF40 (₹620/kg), PEI Ultem (₹1,480/kg), PEEK (₹5,400/kg)`,
      suggestedAction: 'open-enquiry',
      productContext: matchedProduct
    };
  }

  return {
    reply: `Recommended Grade: **${matchedProduct.name}** (${matchedProduct.priceStatus})\n• **Spec:** ${matchedProduct.grade}\n• **Appearance:** ${matchedProduct.color} • **Density:** ${matchedProduct.density}\n• **Key Uses:** ${matchedProduct.applications.join(', ')}\n\nClick **Datasheet** on the card or submit the **Request a Quote** form for batch COA & dispatch lead times.`,
    suggestedAction: 'open-enquiry',
    productContext: matchedProduct
  };
}

function readEnquiries() {
  if (!fs.existsSync(ENQUIRIES_FILE)) return [];
  try {
    const parsed = JSON.parse(fs.readFileSync(ENQUIRIES_FILE, 'utf8'));
    if (!Array.isArray(parsed)) return [];
    return parsed.map(item => ({ status: 'New', ...item }));
  } catch (_) {
    return [];
  }
}

function writeEnquiries(list) {
  fs.writeFileSync(ENQUIRIES_FILE, JSON.stringify(list, null, 2), 'utf8');
}

function readCatalogOverrides() {
  if (!fs.existsSync(CATALOG_OVERRIDES_FILE)) return {};
  try {
    const parsed = JSON.parse(fs.readFileSync(CATALOG_OVERRIDES_FILE, 'utf8'));
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch (_) {
    return {};
  }
}

function writeCatalogOverrides(overrides) {
  fs.writeFileSync(CATALOG_OVERRIDES_FILE, JSON.stringify(overrides, null, 2), 'utf8');
}

function getMergedCatalog() {
  const overrides = readCatalogOverrides();
  return POLYMER_CATALOG.map(item => {
    const ov = overrides[item.id] || {};
    return {
      ...item,
      priceStatus: typeof ov.priceStatus === 'string' && ov.priceStatus.trim() ? ov.priceStatus.trim() : item.priceStatus,
      inStock: typeof ov.inStock === 'boolean' ? ov.inStock : true
    };
  });
}

const server = http.createServer(async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  const parsedUrl = new URL(req.url, `http://localhost:${PORT}`);
  const pathname = decodeURIComponent(parsedUrl.pathname);

  if (req.method === 'GET' && (pathname === '/api/polymers' || pathname === '/api/catalog')) {
    const merged = getMergedCatalog();
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ status: 'ok', polymers: merged, catalog: merged }));
    return;
  }

  if (req.method === 'GET' && pathname === '/api/admin/enquiries') {
    const list = readEnquiries().slice().reverse();
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ status: 'ok', enquiries: list }));
    return;
  }

  if (req.method === 'PATCH' && pathname.startsWith('/api/admin/enquiries/')) {
    try {
      const refId = decodeURIComponent(pathname.slice('/api/admin/enquiries/'.length)).trim();
      const body = await readJsonBody(req);
      const allowed = new Set(['New', 'Quoted', 'Won', 'Closed']);
      const nextStatus = String(body.status || '').trim();
      if (!refId || !allowed.has(nextStatus)) {
        res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ error: 'Invalid enquiry ID or status.' }));
        return;
      }
      const list = readEnquiries();
      const idx = list.findIndex(e => e.referenceId === refId);
      if (idx === -1) {
        res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ error: 'Enquiry not found.' }));
        return;
      }
      list[idx].status = nextStatus;
      list[idx].updatedAt = new Date().toISOString();
      writeEnquiries(list);
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ status: 'ok', record: list[idx] }));
    } catch (_) {
      res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ error: 'Could not update enquiry.' }));
    }
    return;
  }

  if (req.method === 'DELETE' && pathname.startsWith('/api/admin/enquiries/')) {
    const refId = decodeURIComponent(pathname.slice('/api/admin/enquiries/'.length)).trim();
    const list = readEnquiries();
    const next = list.filter(e => e.referenceId !== refId);
    if (next.length === list.length) {
      res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ error: 'Enquiry not found.' }));
      return;
    }
    writeEnquiries(next);
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ status: 'ok', deleted: refId }));
    return;
  }

  if (req.method === 'PATCH' && pathname.startsWith('/api/admin/catalog/')) {
    try {
      const gradeId = decodeURIComponent(pathname.slice('/api/admin/catalog/'.length)).trim();
      const baseItem = POLYMER_CATALOG.find(p => p.id === gradeId);
      if (!baseItem) {
        res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ error: 'Polymer grade not found.' }));
        return;
      }
      const body = await readJsonBody(req);
      const overrides = readCatalogOverrides();
      const curr = overrides[gradeId] || {};
      if (typeof body.priceStatus === 'string' && body.priceStatus.trim()) {
        curr.priceStatus = body.priceStatus.trim().slice(0, 40);
      }
      if (typeof body.inStock === 'boolean') {
        curr.inStock = body.inStock;
      }
      overrides[gradeId] = curr;
      writeCatalogOverrides(overrides);
      const updated = getMergedCatalog().find(p => p.id === gradeId);
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ status: 'ok', item: updated }));
    } catch (_) {
      res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ error: 'Could not update catalog grade.' }));
    }
    return;
  }

  if (req.method === 'POST' && pathname === '/api/chatbot') {
    try {
      const body = await readJsonBody(req);
      if (body && body.simulateError) {
        res.writeHead(503, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ error: 'Assistant service temporarily unavailable.' }));
        return;
      }
      const result = buildChatbotReply(body.message, body.polymerId);
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({
        status: 'ok',
        assistantType: 'Plastic Technical Desk (Verified Catalog)',
        ...result
      }));
    } catch (_) {
      res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ error: 'Invalid request payload.' }));
    }
    return;
  }

  if (req.method === 'POST' && pathname === '/api/enquiry') {
    try {
      const body = await readJsonBody(req);
      const name = String(body.name || '').trim();
      const contact = String(body.contact || '').trim();
      const polymer = String(body.polymer || '').trim();
      if (!name || !contact || !polymer) {
        res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ error: 'Name, email or phone, and polymer selection are required.' }));
        return;
      }
      const existing = readEnquiries();
      const referenceId = 'PLS-' + Date.now().toString(36).toUpperCase();
      const certsRaw = body.certifications;
      const certifications = Array.isArray(certsRaw)
        ? certsRaw.map(c => String(c).trim()).filter(Boolean)
        : String(certsRaw || '').trim();
      const record = {
        referenceId,
        createdAt: new Date().toISOString(),
        status: 'New',
        name,
        company: String(body.company || '').trim(),
        contact,
        polymer,
        family: String(body.family || '').trim(),
        grade: String(body.grade || '').trim(),
        quantity: String(body.quantity || '').trim(),
        certifications,
        notes: String(body.notes || '').trim()
      };
      existing.push(record);
      writeEnquiries(existing);
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ status: 'ok', referenceId, record }));
    } catch (_) {
      res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ error: 'Could not save enquiry.' }));
    }
    return;
  }

  const relativePath =
    pathname === '/' ? 'index.html' :
    (pathname === '/admin' || pathname === '/admin/') ? 'admin.html' :
    pathname.replace(/^\/+/, '');
  const filePath = path.join(BASE_DIR, relativePath);

  if (!filePath.startsWith(BASE_DIR)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  fs.stat(filePath, (err, stat) => {
    if (err || !stat.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    const fileSize = stat.size;
    const rangeHeader = req.headers.range;

    if (rangeHeader) {
      const match = /^bytes=(\d*)-(\d*)$/.exec(String(rangeHeader).trim());
      if (!match) {
        res.writeHead(416, { 'Content-Range': `bytes */${fileSize}` });
        res.end();
        return;
      }

      let start = match[1] ? parseInt(match[1], 10) : 0;
      let end = match[2] ? parseInt(match[2], 10) : fileSize - 1;
      if (!match[1] && match[2]) {
        start = Math.max(0, fileSize - parseInt(match[2], 10));
        end = fileSize - 1;
      }

      if (Number.isNaN(start) || Number.isNaN(end) || start < 0 || end >= fileSize || start > end) {
        res.writeHead(416, { 'Content-Range': `bytes */${fileSize}` });
        res.end();
        return;
      }

      res.writeHead(206, {
        'Content-Range': `bytes ${start}-${end}/${fileSize}`,
        'Accept-Ranges': 'bytes',
        'Content-Length': end - start + 1,
        'Content-Type': contentType,
        'Cache-Control': 'no-cache'
      });
      fs.createReadStream(filePath, { start, end }).pipe(res);
      return;
    }

    res.writeHead(200, {
      'Accept-Ranges': 'bytes',
      'Content-Length': fileSize,
      'Content-Type': contentType,
      'Cache-Control': 'no-cache'
    });
    fs.createReadStream(filePath).pipe(res);
  });
});

server.listen(PORT, () => {
  console.log(`Plastic Industrial Polymers & Elastomers Server running at http://localhost:${PORT}`);
});
