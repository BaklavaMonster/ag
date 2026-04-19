export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <h2 className="text-3xl font-light tracking-tight text-neutral-800 mb-8">
        About the Artist
      </h2>

      <div className="space-y-6 text-sm text-neutral-600 leading-relaxed">
        <p>
          <strong className="text-neutral-800 font-medium">Andie Grande</strong>{" "}
          (1953–2024) was a Franco-American artist whose work spans fiber art,
          painting, mixed media, and sculpture. Based in Paris, she developed a
          distinctive practice centered on the transformation of humble,
          everyday materials into works of contemplative beauty.
        </p>

        <p>
          Her fiber art — assemblages woven from sisal twine, burlap, extruded
          plastic netting, and recycled packaging materials — occupies a unique
          position at the intersection of textile art, environmental practice,
          and spiritual expression. Through patient processes of weaving,
          heating, and layering, Grande elevated discarded materials into richly
          textured compositions that evoke organic landscapes, coral formations,
          and the quiet rhythms of natural growth.
        </p>

        <p>
          Grande&apos;s religious paintings, created for the Église Saint-Laurent
          in Paris&apos;s 10th arrondissement, form a remarkable cycle of works
          exploring the liturgical calendar — from Advent to Pentecost, from the
          Nativity to the Resurrection. These canvases translate sacred themes
          into bold, contemporary visual language while maintaining a
          contemplative stillness.
        </p>

        <p>
          Her abstract paintings and mixed-media compositions reveal a restless
          formal intelligence, moving between gestural expression and structured
          geometry, always guided by an intuitive sense of color and material
          presence.
        </p>

        <p>
          This digital catalog presents a comprehensive survey of Grande&apos;s
          work, drawn from her estate. It encompasses fiber art, religious and
          abstract paintings, mixed-media works, sculpture, and works on paper.
        </p>
      </div>

      <div className="mt-12 pt-8 border-t border-neutral-100">
        <h3 className="text-xs tracking-widest uppercase text-neutral-400 mb-4">
          Selected Exhibitions & Publications
        </h3>
        <ul className="space-y-2 text-sm text-neutral-600">
          <li>The Fibery Gallery, <em>Déconfinement</em>, Paris, 2021</li>
          <li>
            <em>Andie Grande: The Celebration of Matter</em>, Artemorbida
            Textile Magazine, April 2021
          </li>
          <li>
            <em>Threadwork: Women Redefining Fabric Art</em>, Interior Design,
            September 2023
          </li>
          <li>
            <em>Andie Grande</em>, Exhibition Catalog, 2020
          </li>
        </ul>
      </div>
    </div>
  );
}
