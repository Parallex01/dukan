import {
  Plus,
  Minus,
} from "lucide-react";

import type { Product } from "@/types/product";

interface ProductSpecificationsProps {
  product: Product;
}

export default function ProductSpecifications({
  product,
}: ProductSpecificationsProps) {
  return (
    <div
      className="
        divide-y divide-field-border
        border-y border-field-border
      "
    >
      <details className="group" open>
        <summary
          className="
            flex cursor-pointer
            list-none items-center
            justify-between gap-4
            py-5 font-interface
            text-base font-medium
            text-field-green
            [&::-webkit-details-marker]:hidden
          "
        >
          Product specifications

          <Plus
            size={19}
            strokeWidth={1.5}
            className="group-open:hidden"
          />

          <Minus
            size={19}
            strokeWidth={1.5}
            className="
              hidden group-open:block
            "
          />
        </summary>

        <dl className="pb-5">
          {product.specifications.map(
            (specification, index) => (
              <div
                key={`${specification.label}-${index}`}
                className="
                  grid grid-cols-2 gap-4
                  border-b border-field-border/60
                  py-3 text-sm
                  last:border-b-0
                "
              >
                <dt className="text-field-muted">
                  {specification.label}
                </dt>

                <dd
                  className="
                    text-right
                    text-field-green
                  "
                >
                  {specification.value}
                </dd>
              </div>
            )
          )}
        </dl>
      </details>

      <details className="group">
        <summary
          className="
            flex cursor-pointer
            list-none items-center
            justify-between gap-4
            py-5 font-interface
            text-base font-medium
            text-field-green
            [&::-webkit-details-marker]:hidden
          "
        >
          Materials and finish

          <Plus
            size={19}
            strokeWidth={1.5}
            className="group-open:hidden"
          />

          <Minus
            size={19}
            strokeWidth={1.5}
            className="
              hidden group-open:block
            "
          />
        </summary>

        <dl
          className="
            space-y-4 pb-6
            text-sm
          "
        >
          <div
            className="
              grid grid-cols-2 gap-4
            "
          >
            <dt className="text-field-muted">
              Material
            </dt>

            <dd className="text-right">
              {product.material}
            </dd>
          </div>

          <div
            className="
              grid grid-cols-2 gap-4
            "
          >
            <dt className="text-field-muted">
              Colour
            </dt>

            <dd className="text-right">
              {product.color}
            </dd>
          </div>
        </dl>
      </details>

      <details className="group">
        <summary
          className="
            flex cursor-pointer
            list-none items-center
            justify-between gap-4
            py-5 font-interface
            text-base font-medium
            text-field-green
            [&::-webkit-details-marker]:hidden
          "
        >
          Product information

          <Plus
            size={19}
            strokeWidth={1.5}
            className="group-open:hidden"
          />

          <Minus
            size={19}
            strokeWidth={1.5}
            className="
              hidden group-open:block
            "
          />
        </summary>

        <div
          className="
            space-y-4 pb-6
            text-sm leading-[1.8]
            text-field-muted
          "
        >
          <p>{product.description}</p>

          <p>
            Product reference: {product.id}
          </p>

          <p>
            Specifications and prices are
            illustrative catalogue information
            for the FIELDWORK demonstration.
          </p>
        </div>
      </details>
    </div>
  );
}