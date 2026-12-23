
"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  X,
  ShoppingBag,
} from "lucide-react";

import Button from "@/components/ui/Button";

import {
  useCartStore,
  getCartQuantity,
  getCartSubtotal,
} from "@/stores/cart.store";

import { formatPrice } from "@/lib/formatters";

export default function CartSummary() {
  const items = useCartStore(
    (state) => state.items
  );

  const quantity = getCartQuantity(items);
  const subtotal = getCartSubtotal(items);

  const dialogRef =
    useRef<HTMLDialogElement>(null);

  const [checkoutOpen, setCheckoutOpen] =
    useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog || !checkoutOpen) {
      return;
    }

    if (!dialog.open) {
      dialog.showModal();
    }

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow =
        previousOverflow;

      if (dialog.open) {
        dialog.close();
      }
    };
  }, [checkoutOpen]);

  return (
    <>
      <aside
        aria-label="Order summary"
        className="
          border border-field-border
          bg-field-surface
          p-6 sm:p-8 xl:p-10
        "
      >
        <h2
          className="
            font-display
            text-[clamp(2rem,3vw,3rem)]
            leading-tight
            text-field-green
          "
        >
          Order summary
        </h2>

        <div
          className="
            mt-8 space-y-5
            font-interface text-sm
          "
        >
          <div
            className="
              flex items-center
              justify-between gap-4
            "
          >
            <span className="text-field-muted">
              Subtotal ({quantity} items)
            </span>

            <span className="text-field-green">
              {formatPrice(subtotal)}
            </span>
          </div>

          <div
            className="
              flex items-center
              justify-between gap-4
            "
          >
            <span className="text-field-muted">
              Delivery
            </span>

            <span className="text-field-muted">
              Not calculated
            </span>
          </div>

          <div
            className="
              flex items-center
              justify-between gap-4
            "
          >
            <span className="text-field-muted">
              Taxes
            </span>

            <span className="text-field-muted">
              Not calculated
            </span>
          </div>
        </div>

        <div
          className="
            my-7 h-px
            bg-field-border
          "
        />

        <div
          className="
            flex flex-wrap items-center
            justify-between gap-3
          "
        >
          <span
            className="
              font-interface
              text-base font-medium
              text-field-green
            "
          >
            Estimated total
          </span>

          <span
            aria-live="polite"
            className="
              font-interface
              text-2xl font-medium
              tabular-nums
              text-field-green
            "
          >
            {formatPrice(subtotal)}
          </span>
        </div>

        <p
          className="
            mt-3 text-xs leading-relaxed
            text-field-muted
          "
        >
          Product subtotal only. Delivery and
          applicable taxes are not included
          in this demonstration.
        </p>

        <Button
          size="lg"
          fullWidth
          disabled={items.length === 0}
          onClick={() => setCheckoutOpen(true)}
          className="mt-8"
        >
          Proceed to checkout
        </Button>

        <Button
          href="/shop/"
          variant="outline"
          fullWidth
          className="mt-3"
        >
          Continue shopping
        </Button>

        <div
          className="
            mt-7 border-t
            border-field-border pt-6
          "
        >
          <div
            className="
              flex items-start gap-3
            "
          >
            <ShoppingBag
              size={21}
              strokeWidth={1.4}
              className="
                mt-0.5 shrink-0
                text-field-green
              "
            />

            <div>
              <p
                className="
                  font-interface
                  text-sm font-medium
                  text-field-green
                "
              >
                FIELDWORK demonstration
              </p>

              <p
                className="
                  mt-1 text-xs
                  leading-relaxed
                  text-field-muted
                "
              >
                Your shopping bag is saved
                on this device.
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* Checkout demonstration */}

      <dialog
        ref={dialogRef}
        aria-labelledby="checkout-title"
        onCancel={(event) => {
          event.preventDefault();
          setCheckoutOpen(false);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            setCheckoutOpen(false);
          }
        }}
        className="
          fixed inset-0 m-auto
          max-h-[90dvh]
          w-[calc(100%-32px)]
          max-w-[540px]
          overflow-y-auto
          border-0 bg-white
          p-0 text-field-green
          backdrop:bg-black/65
        "
      >
        <div className="relative">
          <div
            className="
              bg-field-green
              p-8 text-white
              sm:p-10
            "
          >
            <button
              type="button"
              aria-label="Close checkout"
              onClick={() =>
                setCheckoutOpen(false)
              }
              className="
                absolute right-4 top-4
                flex size-10
                items-center justify-center
                border border-white/25
                transition-colors
                hover:bg-white
                hover:text-field-green
              "
            >
              <X size={20} />
            </button>

            <ShoppingBag
              size={36}
              strokeWidth={1.2}
              className="mb-6 text-field-brass"
            />

            <h2
              id="checkout-title"
              className="
                font-display
                text-4xl leading-tight
                sm:text-5xl
              "
            >
              Your equipment selection.
            </h2>

            <p
              className="
                mt-4 text-sm
                leading-relaxed
                text-white/70
              "
            >
              Review your selection before
              continuing.
            </p>
          </div>

          <div className="p-7 sm:p-10">
            <div
              className="
                max-h-[200px]
                divide-y divide-field-border
                overflow-y-auto
              "
            >
              {items.map((item) => (
                <div
                  key={item.id}
                  className="
                    flex items-start
                    justify-between gap-4
                    py-4 font-interface
                    text-sm
                  "
                >
                  <div>
                    <p>{item.name}</p>

                    <p
                      className="
                        mt-1 text-xs
                        text-field-muted
                      "
                    >
                      {item.variantName}
                      {" / "}
                      Quantity: {item.quantity}
                    </p>
                  </div>

                  <span className="shrink-0">
                    {formatPrice(
                      item.price * item.quantity
                    )}
                  </span>
                </div>
              ))}
            </div>

            <div
              className="
                mt-4 flex items-center
                justify-between gap-4
                border-t border-field-border
                pt-5
              "
            >
              <span className="font-interface">
                Subtotal
              </span>

              <span
                className="
                  font-interface
                  text-xl font-medium
                "
              >
                {formatPrice(subtotal)}
              </span>
            </div>

            <p
              className="
                mt-6 bg-field-silver
                p-4 text-xs
                leading-relaxed
                text-field-muted
              "
            >
              FIELDWORK is a frontend
              demonstration. Payments, delivery
              and order processing are not
              enabled. No order has been placed.
            </p>

            <Button
              fullWidth
              size="lg"
              className="mt-6"
              onClick={() =>
                setCheckoutOpen(false)
              }
            >
              Return to shopping bag
            </Button>
          </div>
        </div>
      </dialog>
    </>
  );
}
