import Link from "next/link";

export default function AnnouncementBar() {
  return (
    <div
      className="
        flex
        min-h-[36px]
        items-center
        justify-center
        bg-field-green
        px-4
        py-2
        text-center
        text-white
        lg:min-h-[40px]
      "
    >
      <Link
        href="/engineering/"
        className="
          font-interface
          text-[11px]
          font-medium
          leading-[1.4]
          tracking-[0.045em]
          transition-colors
          duration-300
          hover:text-field-brass
          sm:text-[12px]
          lg:text-[13px]
        "
      >
        Discover the craftsmanship behind the game
      </Link>
    </div>
  );
}