import type { PrimaryProject } from "@/content/projects";

/** The one engineering idea behind each product, set as paper labels on its band. */
export function ProjectPlate({ id }: { id: PrimaryProject["id"] }) {
  switch (id) {
    case "edmento-resolve":
      return (
        <figure className="plate plate--auth">
          <div className="paper paper--old">
            <p className="paper__title">Before</p>
            <p>One account</p>
            <ul className="tree">
              <li>A flat list of roles</li>
            </ul>
          </div>
          <div className="paper">
            <p className="paper__title">After</p>
            <p>One account</p>
            <ul className="tree">
              <li>
                First school
                <ul>
                  <li>Teacher</li>
                  <li>Parent</li>
                </ul>
              </li>
              <li>
                Second school
                <ul>
                  <li>Principal</li>
                </ul>
              </li>
            </ul>
          </div>
          <figcaption>I rebuilt sign-in so one person can hold different roles at several schools.</figcaption>
        </figure>
      );
    case "easypack":
      return (
        <figure className="plate plate--pack">
          <p className="stages">
            <b>8</b>
            <span>production stages, from Design to Dispatch</span>
          </p>
          <div className="paper">
            <p className="paper__title">Printed on A4</p>
            <ul className="lines">
              <li>Purchase orders</li>
              <li>Job cards</li>
              <li>Dispatch loading slips</li>
            </ul>
            <p>Camera scanning reads QR and barcodes.</p>
          </div>
          <figcaption>Owners, sales, designers, stores, purchasing, accounts and operators each get their own dashboard.</figcaption>
        </figure>
      );
    case "edmento-bus":
      return (
        <figure className="plate plate--bus">
          <div className="paper">
            <p className="paper__title">Checking an outsourced bus’s mileage</p>
            <ol className="lines">
              <li>Driver photographs the odometer</li>
              <li>Photo is submitted in the app</li>
              <li>A person reviews it</li>
            </ol>
            <p className="stamp">Reviewed by hand</p>
          </div>
          <figcaption>A photo and a manual check avoid the cost of continuous GPS and OCR.</figcaption>
        </figure>
      );
  }
}
