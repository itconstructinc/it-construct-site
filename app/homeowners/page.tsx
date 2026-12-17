import ServicePage from "../components/ServicePage";

export default function HomeownersPage() {
  return (
    <ServicePage
      eyebrow={"Homeowners"}
      title={"Whole-Home Connectivity, Built Like Infrastructure"}
      intro={"Fast, stable Wi-Fi. Clean hardline drops. Smart camera readiness. Built with a white-glove standard—so your home works the way it should."}
      photo="/photos/tv.jpg"
      listTitle={"Home Services"}
      listIntro={"Built to reduce dead zones, improve performance, and keep your setup clean and future-ready."}
      services={[
        "Whole-home Wi-Fi planning & access point placement",
        "Hardline connectivity (Cat6/Cat6A drops) for key rooms",
        "Home office optimization (wired + Wi-Fi performance)",
        "Security camera infrastructure (prewire & clean installs)",
        "Structured wiring panel organization & labeling",
        "Network device placement & tidy rack/shelf setup",
        "Basic segmentation options (guest vs private)",
        "Troubleshooting & remediation (coverage, speed, stability)"
]}
      extraTitle={"Common outcomes"}
      extras={[
        "Stronger Wi-Fi coverage across the home",
        "Less buffering and fewer drops on calls",
        "Wired reliability for gaming/office/streaming",
        "Cleaner, labeled infrastructure you can trust",
        "Camera-ready perimeter with a professional finish",
        "A setup that scales with new devices"
]}
    />
  );
}
