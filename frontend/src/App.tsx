import { Routes, Route } from "react-router";

import HomePage from "./pages/HomePage";
import CreateNote from "./pages/CreateNote";
import EditNote from "./pages/EditNote";
import Header from "./components/Header";
import RootLayout from "./layouts/RootLayout";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="grid grid-rows-[auto_1fr_auto] min-h-screen h-full max-w-screen w-full bg-theme md:pt-4 font-inter text-primary">
      <Header />
      <Routes>
        <Route element={<RootLayout />}>
          <Route index element={<HomePage />} />
          <Route path="/create" element={<CreateNote />} />
          <Route path="/edit" element={<EditNote />} />
        </Route>
      </Routes>
      <Footer />
    </div>
  );
}
