import { useEffect } from "react";
import { Route, Routes } from "react-router-dom";
import { SmoothScroll } from "./components/fx/SmoothScroll";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Changelog } from "./pages/Changelog";
import { Legal } from "./pages/Legal";
import { Status } from "./pages/Status";
import { NotFound } from "./pages/NotFound";
import { Invite } from "./pages/Invite";

export function App() {
  useEffect(() => {
    document.getElementById("boot")?.remove();
    document.documentElement.classList.remove("boot");
  }, []);
  return (
    <>
      <SmoothScroll />
      <Routes>
        <Route path="/invite" element={<Invite />} />
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="changelog" element={<Changelog />} />
          <Route path="legal" element={<Legal />} />
          <Route path="status" element={<Status />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}
