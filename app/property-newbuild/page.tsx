import ServicePage from "../components/ServicePage";

export default function PropertyNewBuildPage() {
  return (
    <ServicePage
      eyebrow={"Property / New Construction"}
      title={"Pre-wire, build-out, and upgrades — done clean and documented."}
      intro={"We partner with builders, developers, and property teams to install structured cabling, Wi-Fi infrastructure, and device readiness before the structure is even complete."}
      photo="/photos/dome.jpg"
      listTitle={"Services"}
      listIntro={"Built for schedule, scalability, and a white-glove finish."}
      services={[
        "New construction low-voltage pre-wire (Cat6/Cat6A)",
        "Access point placement & Wi-Fi infrastructure planning",
        "Camera pre-wire & NVR readiness (clean routes, labeled)",
        "MDF/IDF build-outs + rack/closet organization",
        "Build-to-spec documentation (labels, maps, as-built notes)",
        "Retrofits & upgrades for existing properties",
        "Coordination with GCs/electricians for clean pathways",
        "Turnover refresh: cleanup, re-terminate, re-label, test"
]}
      extraTitle={"Ideal projects"}
      extras={[
        "Multi-unit residential / mixed use",
        "Retail plazas / strip centers",
        "Hotels / hospitality upgrades",
        "New-build homes with high-end networking",
        "Light commercial build-outs",
        "Portfolio-wide standardization"
]}
    />
  );
}
