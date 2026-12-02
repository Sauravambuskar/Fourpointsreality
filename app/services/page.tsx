import type { Metadata } from "next";
import { ServicesPageView } from "@/components/FourPointsPages";

export const metadata: Metadata = { title: "Services", description: "Residential, investment, land development and commercial property advisory from FourPoints Realty." };

export default function ServicesPage() { return <ServicesPageView />; }
