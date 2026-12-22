// All page copy comes from the website development brief. Management must approve it before launch.

export const services = [
  {
    slug: "healthcare-surgical-waste",
    name: "Healthcare & Surgical Waste Management",
    short:
      "Specialised collection of healthcare and surgical waste categories covered by the company's applicable authorisations.",
    image: "/images/service-healthcare.svg",
    alt: "Illustration of colour-coded healthcare waste containers",
    metaTitle: "Clinical & Surgical Waste Collection in Sri Lanka",
    metaDescription:
      "Clinical and surgical waste collection in Sri Lanka for hospitals, medical centres and laboratories, with scheduled service and handover records.",
    intro:
      "Healthcare waste requires specialised attention due to the potential risks it can present to healthcare workers, patients, the public and the environment. We provide healthcare and surgical waste collection services for eligible healthcare institutions and medical establishments, focusing on organised collection arrangements, appropriate handling and responsible waste management. Our services are designed around the requirements of each healthcare facility and the applicable environmental and regulatory requirements.",
    listTitle: "Who we serve",
    list: [
      "Hospitals and private medical centres",
      "Surgical centres",
      "Medical laboratories",
      "Dental clinics",
      "Dialysis centres",
      "Other eligible healthcare institutions",
    ],
    secondTitle: "Collection process",
    second: [
      "Customer enquiry and waste assessment",
      "Verification of waste category and collection requirements",
      "Agreement on collection frequency and service arrangements",
      "Collection and authorised transportation",
      "Handover to the appropriate authorised treatment facility",
      "Relevant collection and handover documentation",
    ],
    cta: "Request Healthcare Waste Collection",
    formValue: "Healthcare/Surgical",
  },
  {
    slug: "industrial-waste",
    name: "Industrial Waste Management",
    short:
      "Waste collection solutions for manufacturing and industrial establishments, subject to waste acceptance and applicable requirements.",
    image: "/images/service-industrial.svg",
    alt: "Illustration of baled industrial waste beside a factory",
    metaTitle: "Industrial Waste Collection in Sri Lanka",
    metaDescription:
      "Industrial waste collection in Sri Lanka for factories and manufacturers, arranged around waste type, volume, frequency and regulatory requirements.",
    intro:
      "Industrial operations generate different types of waste depending on their manufacturing processes and business activities. We provide waste collection solutions for industrial and manufacturing establishments, supporting the organised collection and responsible management of suitable waste streams. Our services are developed according to the nature of the waste, generation volumes, collection frequency and applicable regulatory requirements.",
    listTitle: "Waste streams we can assess",
    list: [
      "Production rejects",
      "Non-recyclable packaging waste",
      "Plastic and packaging residues",
      "Textile and fabric offcuts",
      "Suitable rubber waste",
      "Other accepted industrial waste streams",
    ],
    secondTitle: "Before we collect",
    second: [
      "Every waste stream is checked for acceptance",
      "Regulatory requirements are confirmed",
      "Volumes and collection frequency are agreed",
    ],
    cta: "Request Industrial Waste Collection",
    formValue: "Industrial",
  },
  {
    slug: "commercial-waste",
    name: "Commercial Waste Management",
    short: "Organised waste collection arrangements for commercial organisations and business premises.",
    image: "/images/service-commercial.svg",
    alt: "Illustration of recycling bins outside commercial buildings",
    metaTitle: "Commercial Waste Management in Sri Lanka",
    metaDescription:
      "Commercial waste management in Sri Lanka for hotels, supermarkets, restaurants, offices and warehouses, with collection schedules that fit your premises.",
    intro:
      "We support commercial organisations with organised waste collection arrangements designed around their operational requirements. Our approach focuses on understanding waste generation, establishing suitable collection schedules and facilitating responsible waste management. We aim to provide dependable services that help businesses maintain clean, organised and environmentally responsible premises.",
    listTitle: "Who we serve",
    list: [
      "Hotels and resorts",
      "Supermarkets",
      "Restaurants",
      "Shopping complexes",
      "Office buildings",
      "Warehouses",
      "Distribution centres",
      "Retail establishments",
    ],
    secondTitle: "How it works",
    second: ["We learn how your premises generate waste", "We agree a suitable schedule", "We collect and keep the relevant records"],
    cta: "Request Commercial Waste Collection",
    formValue: "Commercial",
  },
];

export const industries = [
  { name: "Healthcare", text: "Hospitals, clinics, laboratories, surgical centres and medical facilities.", image: "/images/industry-healthcare.svg", service: "healthcare-surgical-waste" },
  { name: "Pharmaceuticals", text: "Pharmaceutical manufacturers and related establishments, subject to accepted waste categories.", image: "/images/industry-pharma.svg", service: "industrial-waste" },
  { name: "Food & Beverage", text: "Food processing plants and beverage manufacturers.", image: "/images/industry-food.svg", service: "industrial-waste" },
  { name: "Apparel & Textiles", text: "Garment factories and textile manufacturers.", image: "/images/industry-apparel.svg", service: "industrial-waste" },
  { name: "Industrial Manufacturing", text: "Plastic, rubber, packaging and engineering industries.", image: "/images/industry-manufacturing.svg", service: "industrial-waste" },
  { name: "Logistics & Commercial", text: "Warehouses, distribution centres, hotels and other commercial premises.", image: "/images/industry-logistics.svg", service: "commercial-waste" },
];

export const approach = [
  { title: "Understand", text: "Assess your waste generation and service requirements." },
  { title: "Plan", text: "Establish suitable collection arrangements and procedures." },
  { title: "Collect", text: "Carry out collection and transportation in accordance with applicable authorisations." },
  { title: "Manage responsibly", text: "Coordinate appropriate handover and authorised downstream management of waste." },
];

export const vision =
  "To contribute to a cleaner, healthier and more sustainable Sri Lanka, becoming a trusted waste management partner and helping create a better environment for future generations.";

export const mission =
  "To provide reliable and responsible waste management services through professional operations, regulatory compliance and customer-focused solutions, while encouraging better waste practices and supporting environmental protection.";

export const values = [
  { title: "Responsibility", text: "We take our role in the waste management process seriously and aim to act responsibly towards customers, communities and the environment." },
  { title: "Environmental care", text: "The way waste is managed matters. We support appropriate handling and responsible practices within our authorised scope." },
  { title: "Integrity", text: "We communicate clearly about our services, authorisations, processes and the role of any approved partners." },
  { title: "Continuous improvement", text: "We seek opportunities to improve service quality, efficiency and environmental awareness over time." },
  { title: "Partnership", text: "Better waste management is a responsibility shared with customers, employees and partners." },
];

export const reasons = [
  { title: "Regulatory awareness", text: "Services delivered within applicable regulatory and licensing requirements." },
  { title: "Reliable collection", text: "Organised collection arrangements based on your requirements." },
  { title: "Responsible documentation", text: "Relevant collection and handover records to support traceability." },
  { title: "Customer-focused service", text: "Flexible service arrangements and long-term business relationships." },
];

export const whyItMatters = [
  { title: "Protecting our environment", text: "Encouraging responsible handling to help reduce the impact of improperly managed waste.", icon: "leaf" },
  { title: "Supporting safer communities", text: "Promoting appropriate collection and handling for the waste streams we are authorised to manage.", icon: "shield" },
  { title: "Working together", text: "Supporting customers, employees and authorised partners in taking shared responsibility.", icon: "people" },
  { title: "Thinking long term", text: "Improving processes and environmental awareness with future generations in mind.", icon: "cycle" },
] as const;

export const faqs = [
  { q: "What types of waste management services do you provide?", a: "We provide healthcare, surgical, industrial and commercial waste collection services within the scope of our applicable authorisations." },
  { q: "Which organisations can request your services?", a: "Hospitals, medical centres, laboratories, manufacturing facilities, warehouses, hotels and other eligible commercial establishments." },
  { q: "Do you provide scheduled waste collection?", a: "Collection arrangements can be discussed according to waste generation volumes, location and operational requirements, subject to service availability and applicable approvals." },
  { q: "How can we request a collection service?", a: "Contact our team through the website enquiry form, telephone or WhatsApp to discuss your requirements." },
  { q: "Do you provide waste collection records?", a: "Relevant collection and handover documentation is provided in accordance with the applicable service arrangement and operational requirements." },
  { q: "Do you collect all types of industrial and healthcare waste?", a: "Waste acceptance is subject to waste classification, service capability and the applicable regulatory authorisations." },
];
