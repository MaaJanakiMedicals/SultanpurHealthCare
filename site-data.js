/* EDIT THIS FILE ONCE: common business details used across the whole website.
   GST: list only actual GSTINs allotted to this business. Multiple services do not
   automatically require separate GSTINs. Separate registrations are subject to GST law. */
window.SITE_DATA = {
  brand: "Sultanpur Care",
  tagline: "X-Ray • Pathology • Medical Store & Pharmacy",
  address: "Civil Lines, Near District Hospital, Sultanpur, Uttar Pradesh 228001",
  phone: "+91-9415610060",
  whatsapp: "919415610060",
  email: "info@ynitsolutions.com",
  hours: "08:00AM-08:00PM",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Sultanpur%2C%20Uttar%20Pradesh",
  /* Exact details must match current original documents. Do not publish placeholders. */
  pharmacy: {
    legalName: "M/s Sultanpur Care Medical Store",
    licenceHolder: "Rajesh Kumar Srivastava",
    licensedAddress: "Shop No. 12, Ground Floor, Civil Lines, Sultanpur, UP 228001",
    licences: [
      { type: "Retail Drug Licence - Form 20", number: "UP-SLN-20-104829" },
      { type: "Retail Drug Licence - Form 21", number: "UP-SLN-21-104830" }
    ],
    pharmacist: {
      name: "Amit Kumar Verma",
      registration: "UPPCI-78452",
      photo: "assets/images/registered-pharmacist.jpg",
      qualification: "D.Pharm (Diploma in Pharmacy)",
      validity: "Valid up to 31-Dec-2028"
    }
  },
  gstRegistrations: [
    { 
      business: "Sultanpur Care Healthcare Pvt. Ltd.", 
      service: "Pharmacy & Medical Store", 
      gstin: "09AABCS1429B1Z5", 
      address: "Shop No. 12, Civil Lines, Sultanpur, Uttar Pradesh 228001" 
    },
    { 
      business: "Sultanpur Care Diagnostics", 
      service: "Pathology & X-Ray Services", 
      gstin: "09AAKCS8912M1Z2", 
      address: "First Floor, Civil Lines, Sultanpur, Uttar Pradesh 228001" 
    }
  ],
  xray: {
    facility: "Sultanpur Care Digital X-Ray Centre",
    approval: "AERB/UP/XR-2024/009481",
    equipment: "Allengers 300mA High Frequency Digital X-Ray Machine",
    operator: "Suresh Singh (Diploma in Medical Radiography)"
  },
  pathology: {
    labName: "Sultanpur Care Pathology & Diagnostic Lab",
    registration: "CMO/SLN/CLN-EST/2023/412",
    pathologist: "Dr. Priya Mishra (MBBS, MD - Pathology)",
    reportSignatory: "Dr. Priya Mishra"
  },
  certificates: [
    { label: "Drug Licence - Form 20 / 21", file: "assets/certificates/drug-licence.pdf" },
    { label: "Registered Pharmacist Certificate", file: "assets/certificates/pharmacist-registration.pdf" },
    { label: "AERB X-Ray Approval", file: "assets/certificates/aerb-xray-approval.pdf" },
    { label: "Pathology / Laboratory Registration", file: "assets/certificates/pathology-registration.pdf" },
    { label: "GST Registration Certificate(s)", file: "assets/certificates/gst-registration.pdf" }
  ]
};
