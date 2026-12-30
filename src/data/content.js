// ============================================================
// SHINEPEB SOLUTIONS — site content
// Everything on this page is EDITABLE PLACEHOLDER CONTENT.
// Replace with verified company facts before launch.
// ============================================================

export const stats = [
  { value: 'PEB', label: 'Specialist focus' },
  { value: 'Design', label: 'Engineering-led delivery' },
  { value: 'India', label: 'Based in Hyderabad' },
];

export const services = [
  {
    slug: 'structural-design-engineering',
    title: 'Structural Design & Engineering',
    icon: 'compass',
    summary: 'Code-compliant structural design for pre-engineered and conventional buildings.',
    description: 'Our engineering team prepares structural calculations, drawings and connection details for PEB systems and custom structures. Every design is checked against the loads, spans and site conditions of your project before fabrication begins.',
    features: ['Load and wind analysis', 'Connection detailing', 'Drawing and calculation packages', 'Design review support'],
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&q=80&auto=format&fit=crop',
  },
  {
    slug: 'pre-engineered-buildings',
    title: 'Pre-Engineered Buildings',
    icon: 'layers',
    summary: 'Fast, efficient building systems for industrial and commercial requirements.',
    description: 'We supply and erect pre-engineered steel buildings engineered for speed of construction, clear spans and long service life — from warehouses and factories to commercial and institutional structures.',
    features: ['Clear-span structural systems', 'Insulated wall and roof cladding', 'Mezzanine and canopy options', 'Code-compliant delivery'],
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80&auto=format&fit=crop',
  },
  {
    slug: 'steel-fabrication-supply',
    title: 'Steel Fabrication & Supply',
    icon: 'code',
    summary: 'Precision fabrication of structural steel components and assemblies.',
    description: 'Controlled fabrication of columns, rafters, purlins, bracing and custom steel assemblies — produced to the approved drawings with documented quality checks at every stage.',
    features: ['CNC cutting and drilling', 'Shop assembly and trial fitting', 'Material traceability', 'Dispatch logistics coordination'],
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200&q=80&auto=format&fit=crop',
  },
  {
    slug: 'project-management-installation',
    title: 'Project Management & Installation',
    icon: 'workflow',
    summary: 'End-to-end site execution from foundation readiness to handover.',
    description: 'A single point of accountability for scheduling, erection crews, safety and quality on site. We coordinate civil works interfaces and keep your project moving to plan.',
    features: ['Site erection and commissioning', 'Safety and quality management', 'Schedule and cost coordination', 'Handover documentation'],
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1200&q=80&auto=format&fit=crop',
  },
  {
    slug: 'cladding-finishes',
    title: 'Cladding & Building Envelope',
    icon: 'pen-tool',
    summary: 'Durable, energy-efficient envelopes that protect and perform.',
    description: 'Roof and wall cladding systems, insulation, skylights and façade finishes selected for your climate, use and budget — installed as part of a coordinated building package.',
    features: ['Insulated sandwich panels', 'Profile and finish options', 'Natural lighting solutions', 'Weather-tight detailing'],
    image: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1200&q=80&auto=format&fit=crop',
  },
  {
    slug: 'digital-solutions',
    title: 'Digital & Engineering Solutions',
    icon: 'bot',
    summary: 'Technology that keeps projects, documents and teams in sync.',
    description: 'Drawing management, project documentation and practical digital tools that help engineering and construction teams work faster and with fewer errors.',
    features: ['Drawing and document control', 'Project tracking dashboards', 'Workflow automation', 'Cloud collaboration setup'],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80&auto=format&fit=crop',
  },
];

export const industries = [
  {
    slug: 'warehousing-logistics',
    title: 'Warehousing & Logistics',
    summary: 'Clear-span storage and distribution facilities built for fast throughput.',
    image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?w=1200&q=80&auto=format&fit=crop',
    points: ['High-bay and mezzanine structures', 'Dock and canopy integration', 'Rapid deployment timelines'],
  },
  {
    slug: 'industrial-manufacturing',
    title: 'Industrial & Manufacturing',
    summary: 'Factory and production buildings engineered around your processes.',
    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1200&q=80&auto=format&fit=crop',
    points: ['Heavy-duty floor systems', 'Crane and utility integration', 'Process-driven layouts'],
  },
  {
    slug: 'commercial-buildings',
    title: 'Commercial Buildings',
    summary: 'Offices, showrooms and business parks with a refined architectural finish.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80&auto=format&fit=crop',
    points: ['Feature façades and glazing', 'Column-free interiors', 'Future expansion ready'],
  },
  {
    slug: 'agro-cold-storage',
    title: 'Agro & Cold Storage',
    summary: 'Processing, storage and pack-house structures for the agri-value chain.',
    image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1200&q=80&auto=format&fit=crop',
    points: ['Temperature-controlled envelopes', 'Ventilation and drainage detailing', 'Scalable phased construction'],
  },
  {
    slug: 'institutional-educational',
    title: 'Institutional & Educational',
    summary: 'Durable campuses, workshops and institutional buildings.',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200&q=80&auto=format&fit=crop',
    points: ['Long-life structural systems', 'Safety-focused detailing', 'Phased campus delivery'],
  },
  {
    slug: 'sports-recreation',
    title: 'Sports & Recreation',
    summary: 'Large-span arenas, stadia and recreational facilities.',
    image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=1200&q=80&auto=format&fit=crop',
    points: ['Clear-span roofing systems', 'Spectator and service areas', 'Acoustic and light control'],
  },
];

// Demonstration projects — clearly labelled as concepts, not client work.
export const projects = [
  {
    slug: 'reddypalem-distribution-park',
    title: 'Reddypalem Distribution Park',
    category: 'Warehousing',
    isConcept: true,
    year: '2025',
    client: 'Concept demonstration',
    featured: true,
    technologies: ['PEB structural system', 'Insulated panels', 'Mezzanine'],
    summary: 'A 40,000 sq ft clear-span logistics facility concept with dock canopies and a two-level office block.',
    description: 'The challenge: a regional distributor needed fast, column-free storage with room to expand.\n\nOur approach: a pre-engineered portal frame system with insulated wall and roof panels, dock-height canopies and an attached office module.\n\nThe result: a demonstration of how a complete warehouse can be engineered, fabricated and erected on a compressed schedule.',
    image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?w=1400&q=80&auto=format&fit=crop',
  },
  {
    slug: 'mediforge-plant',
    title: 'MediForge Manufacturing Plant',
    category: 'Industrial',
    isConcept: true,
    year: '2024',
    client: 'Concept demonstration',
    featured: true,
    technologies: ['Heavy-duty PEB', 'Crane runway beams', 'Ventilated cladding'],
    summary: 'A precision-manufacturing facility concept with crane bays and controlled environments.',
    description: 'The challenge: a medical-device manufacturer required clean, flexible production space with overhead crane coverage.\n\nOur approach: a heavy-duty PEB with crane runway beams, insulated panels and zoned ventilation.\n\nThe result: a demonstration of industrial buildings designed around process, not just structure.',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1400&q=80&auto=format&fit=crop',
  },
  {
    slug: 'orbit-business-park',
    title: 'Orbit Business Park',
    category: 'Commercial',
    isConcept: true,
    year: '2025',
    client: 'Concept demonstration',
    featured: true,
    technologies: ['Glazed façade', 'Clear-span offices', 'Solar-ready roof'],
    summary: 'A contemporary commercial block concept with a glazed entrance and column-free floor plates.',
    description: 'The challenge: a developer wanted an office address that feels premium without premium cost.\n\nOur approach: a steel-framed structure with a feature glazed façade, column-free floors and a service-integrated roof.\n\nThe result: a demonstration of commercial architecture delivered on a PEB budget and timeline.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1400&q=80&auto=format&fit=crop',
  },
  {
    slug: 'greenharvest-pack-house',
    title: 'GreenHarvest Pack House',
    category: 'Agro',
    isConcept: true,
    year: '2024',
    client: 'Concept demonstration',
    featured: false,
    technologies: ['Ventilated envelope', 'Drainage systems', 'Phased PEB'],
    summary: 'A fresh-produce pack-house concept designed for hygiene, airflow and rapid construction.',
    description: 'The challenge: a grower cooperative needed a hygienic packing and grading facility near the fields.\n\nOur approach: a ventilated PEB envelope with graded floors, drainage and easy-clean finishes.\n\nThe result: a demonstration of building agriculture infrastructure quickly and efficiently.',
    image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1400&q=80&auto=format&fit=crop',
  },
  {
    slug: 'apex-cold-storage',
    title: 'Apex Cold Storage',
    category: 'Cold Chain',
    isConcept: true,
    year: '2025',
    client: 'Concept demonstration',
    featured: false,
    technologies: ['Insulated panels', 'Vapor barriers', 'Multi-zone layout'],
    summary: 'A multi-temperature cold-storage concept with insulated envelope and zoned chambers.',
    description: 'The challenge: a food distributor needed multi-temperature storage close to the highway.\n\nOur approach: high-performance insulated panels, vapor-tight detailing and a layout that separates receiving, storage and dispatch.\n\nThe result: a demonstration of cold-chain buildings engineered as systems.',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1400&q=80&auto=format&fit=crop',
  },
  {
    slug: 'vertex-arena',
    title: 'Vertex Sports Arena',
    category: 'Sports',
    isConcept: true,
    year: '2024',
    client: 'Concept demonstration',
    featured: false,
    technologies: ['Long-span roof', 'Acoustic lining', 'LED lighting grid'],
    summary: 'An indoor arena concept with a long-span roof and controlled acoustics.',
    description: 'The challenge: a sports academy wanted a covered arena usable year-round.\n\nOur approach: a long-span portal frame with acoustic roof lining and an integrated lighting grid.\n\nThe result: a demonstration of how PEB systems can create large, usable clear spaces.',
    image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=1400&q=80&auto=format&fit=crop',
  },
];

export const jobs = [
  {
    slug: 'structural-design-engineer',
    title: 'Structural Design Engineer',
    type: 'Full-time',
    location: 'Hyderabad',
    summary: 'Prepare and check structural designs for PEB and custom building projects.',
    responsibilities: ['Prepare calculations and drawings in STAAD/AutoCAD', 'Review connection details and fabrication drawings', 'Coordinate with site teams during erection'],
  },
  {
    slug: 'peb-detailing-executive',
    title: 'PEB Detailing Executive',
    type: 'Full-time',
    location: 'Hyderabad',
    summary: 'Develop fabrication-level detailing packages for pre-engineered building projects.',
    responsibilities: ['Produce shop drawings and erection drawings', 'Coordinate with fabrication vendors', 'Maintain drawing registers and revision control'],
  },
  {
    slug: 'site-execution-engineer',
    title: 'Site Execution Engineer',
    type: 'Full-time',
    location: 'Pan-India projects',
    summary: 'Lead erection and installation activities on live PEB projects.',
    responsibilities: ['Supervise erection crews and subcontractors', 'Ensure safety and quality compliance', 'Report progress and resolve site issues'],
  },
  {
    slug: 'project-coordinator',
    title: 'Project Coordinator',
    type: 'Full-time',
    location: 'Hyderabad',
    summary: 'Keep projects, documents and stakeholders aligned from enquiry to handover.',
    responsibilities: ['Maintain project documentation', 'Coordinate vendors and clients', 'Track schedules and deliverables'],
  },
];

export const mission = 'To deliver structurally sound, efficiently built and beautifully finished buildings — on time, on budget and built to last.';
export const vision = 'To be the pre-engineered building partner that Indian businesses trust for their most important structures.';

export const approach = [
  { title: 'Understand', text: 'We start with your building requirement, site conditions and budget — not a catalogue.' },
  { title: 'Engineer', text: 'Every structure is designed, calculated and detailed before a single component is fabricated.' },
  { title: 'Fabricate', text: 'Controlled shop production with documented quality checks keeps tolerances tight.' },
  { title: 'Erect & hand over', text: 'Experienced site teams assemble quickly and safely, then hand over a documented building.' },
];

export const values = [
  { title: 'Structural integrity', text: 'Safety and sound engineering are never negotiated.' },
  { title: 'Transparency', text: 'Clear quotations, honest timelines and direct communication.' },
  { title: 'Craftsmanship', text: 'We care about the details you see and the structure you do not.' },
  { title: 'Reliability', text: 'We commit only to what we can deliver, then deliver it.' },
  { title: 'Continuous improvement', text: 'We refine our processes with every project we complete.' },
  { title: 'Partnership', text: 'We measure success by long-term relationships, not one-off contracts.' },
];

export const reasons = [
  { title: 'Engineering-led', text: 'Design and calculation drive every decision, so the building performs as drawn.' },
  { title: 'Fast delivery', text: 'Pre-engineered systems compress schedules without compromising quality.' },
  { title: 'Single-point accountability', text: 'Design, fabrication, supply and erection under one roof.' },
  { title: 'Built to Indian conditions', text: 'Designed for local wind, seismic and climate requirements.' },
  { title: 'Transparent pricing', text: 'Detailed BOQs and clear quotations before you commit.' },
  { title: 'After-sales support', text: 'Documentation, maintenance guidance and support after handover.' },
];
