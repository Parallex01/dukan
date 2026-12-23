import AnnouncementBar from "./AnnouncementBar";

import Navbar from "@/components/navigation/Navbar";

export default function Header() {
  return (
    <>
      <AnnouncementBar />

      <header
        className="
          sticky
          top-0
          z-50
          w-full
          shrink-0
          bg-white
        "
      >
        <Navbar />
      </header>
    </>
  );
}