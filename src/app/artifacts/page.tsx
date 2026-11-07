import ProjectArchive from "@/components/ProjectArchive";
export default function ArtifactsPage() {
  return (
    <main id="main-content" className="shell route-page">
      <header className="page-heading">
        <p className="eyebrow">01 / The project archive</p>
        <h1>
          Built with intent.
          <br />
          <em>Explored in depth.</em>
        </h1>
        <p>
          A closer look at the interfaces, systems, and ideas behind the work.
        </p>
      </header>
      <ProjectArchive />
    </main>
  );
}
