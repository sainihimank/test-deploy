const clients = [
  {name:"adp", src:"/adp.svg"},
  {name:"bayer", src:"/bayer.svg"},
  {name:"cat", src:"/crif.png"},
  {name:"hcl", src:"/hcl.png"},
  {name:"ibm", src:"/ibm.png"},
  {name:"rel", src:"/rel.png"}
];

export default function Clients() {
  return (
    <section id="clients" className="bg-section-alt px-4 py-10">
      <div className="container mx-auto max-w-5xl text-center">
        <h2 className="text-3xl md:text-4xl font-bold">
          Our Proven <span className="text-primary">Partnerships</span>
        </h2>
        <p className="mt-2 text-sm text-primary/80">Successful Collaborations With The Industry's Best</p>
        <div className="mx-auto mt-8 grid max-w-5xl grid-cols-3 items-center gap-6 md:grid-cols-6">
          {clients.map((c) => (
            <div
              key={c.name}
              className="h-16"
              title={`${c.name} logo`}
            >
              <img src={c.src} alt={c.name} className="h-full w-auto mx-auto" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
