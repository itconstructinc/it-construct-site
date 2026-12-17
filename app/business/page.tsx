import ServicePage from "../components/ServicePage";

export default function BusinessPage() {
  return (
    <ServicePage
      eyebrow={"Business"}
      title={"Business Infrastructure That Stays Fast, Secure, and Clean"}
      intro={"From POS and guest Wi-Fi to camera infrastructure and structured cabling—IT Construct installs and organizes systems so your operations don’t slow down."}
      photo="/photos/pos.jpg"
      listTitle={"Business Services"}
      listIntro={"Built for uptime, clarity, and scalability—without the mess."}
      services={[
        "Structured cabling (Cat6/Cat6A) for offices, POS, back-of-house",
        "Wi-Fi deployment (staff vs guest segmentation options)",
        "Camera infrastructure & clean installs (NVR-ready)",
        "Network closet cleanup, labeling, and documentation",
        "New device installs: APs, switches, routers, POS peripherals",
        "Troubleshooting: drops, coverage, throughput, stability",
        "Retail / restaurant / hotel / plaza-ready infrastructure support",
        "Basic network design options (VLANs, secure access, tidy layout)"
]}
      extraTitle={"Best for"}
      extras={[
        "Restaurants & cafés",
        "Retail stores & POS environments",
        "Gas stations / convenience stores",
        "Hotels / short-stay properties",
        "Small offices & professional services",
        "Plazas & multi-tenant commercial spaces"
]}
    />
  );
}
