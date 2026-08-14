import Navbar from "@/components/Navbar";
import SmoothScroller from "@/components/SmoothScroller";
import { Outlet } from "react-router-dom";

export default function RootLayout() {
  return (
    <>
      <Navbar />
      <SmoothScroller>
        <Outlet />
      </SmoothScroller>
    </>
  );
}
