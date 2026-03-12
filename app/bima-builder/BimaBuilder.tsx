"use client";

import { BimaProvider, useBima } from "./BimaContext";
import ProductTypePage from "./pages/ProductTypePage";
import CoveragePage from "./pages/CoveragePage";
import PricingPage from "./pages/PricingPage";
import UnderwritingPage from "./pages/UnderwritingPage";
import DistributionPage from "./pages/DistributionPage";
import CompliancePage from "./pages/CompliancePage";
import LaunchPage from "./pages/LaunchPage";

function BimaRouter() {
  const { page } = useBima();

  switch (page) {
    case 0:
      return <ProductTypePage />;
    case 1:
      return <CoveragePage />;
    case 2:
      return <PricingPage />;
    case 3:
      return <UnderwritingPage />;
    case 4:
      return <DistributionPage />;
    case 5:
      return <CompliancePage />;
    case 6:
      return <LaunchPage />;
    default:
      return <ProductTypePage />;
  }
}

export default function BimaBuilder() {
  return (
    <BimaProvider>
      <BimaRouter />
    </BimaProvider>
  );
}
