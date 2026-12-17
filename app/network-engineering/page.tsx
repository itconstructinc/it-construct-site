import ServicePage from "../components/ServicePage";

export default function NetworkEngineeringPage() {
  return (
    <ServicePage
      eyebrow={"Network Engineering & Configuration"}
      title={"Network Engineering That Matches the Infrastructure Beneath It"}
      intro={"Project-based network configuration, optimization, and documentation for homes, businesses, and new construction—built for reliability, clarity, and long-term performance."}
      photo="/photos/rack.jpg"
      listTitle={"Configuration Services"}
      listIntro={"Broad enough for real-world environments, specific enough to be actionable."}
      services={[
        "Router & switch configuration (project-based)",
        "VLAN design & segmentation (guest / ops / management)",
        "Trunking & access port design and cleanup",
        "Wi-Fi configuration (SSIDs, segmentation, roaming basics)",
        "Firewall baseline + secure remote access options",
        "Site-to-site VPN and secure connectivity (scope-dependent)",
        "Network audits, remediation plans, and optimization",
        "Documentation: diagrams, inventories, and configuration summaries"
]}
      extraTitle={"What you receive"}
      extras={[
        "Configuration summary (what changed & why)",
        "Simple network diagram",
        "Device inventory + IP plan (as needed)",
        "Validation checklist (basic health checks)",
        "Recommendations for next steps (optional)",
        "One accountable partner from physical to logical"
]}
    />
  );
}
