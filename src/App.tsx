import { Routes, Route, Outlet } from "react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import HomePage from "@/pages/HomePage";
import DealsPage from "@/pages/DealsPage";
import DealDetailPage from "@/pages/DealDetailPage";
import SellPage from "@/pages/SellPage";
import VerificationChecksPage from "@/pages/VerificationChecksPage";
import BuyerGuidesPage from "@/pages/BuyerGuidesPage";
import SafeMeetupPage from "@/pages/SafeMeetupPage";
import TermsPrivacyPage from "@/pages/TermsPrivacyPage";

function Layout() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans antialiased">
      <Navbar />
      <div className="flex-1">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="deals" element={<DealsPage />} />
        <Route path="deals/:id" element={<DealDetailPage />} />
        <Route path="sell" element={<SellPage />} />
        <Route path="verification" element={<VerificationChecksPage />} />
        <Route path="buyer-guide" element={<BuyerGuidesPage />} />
        <Route path="safe-meetup" element={<SafeMeetupPage />} />
        <Route path="terms-privacy" element={<TermsPrivacyPage />} />
      </Route>
    </Routes>
  );
}
