"use client";

export default function Projects() {
  const projects = [
    "Analyse réseau Wireshark",
    "API sécurisée",
    "Dashboard Data",
  ];

  return (
    <section className="h-screen flex flex-col justify-center items-center">

      <h2 className="text-3xl mb-10 glow">Projects</h2>

      <div className="flex gap-6">
        {projects.map((p, i) => (
          <div key={i} className="card p-6 w-[200px] text-center">
            {p}
          </div>
        ))}
      </div>

    </section>
  );
}