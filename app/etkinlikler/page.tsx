import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "../components/common/Container";
import { etkinliklerAPI } from "../../lib/api";
import { EtkinliklerClient } from "./EtkinliklerClient";

export default async function Etkinlikler() {
  // Fetch etkinlikler from API
  let etkinliklerList: any[] = [];
  try {
    const response = await etkinliklerAPI.getAll();
    if (response.success) {
      etkinliklerList = response.data;
    }
  } catch (error: any) {
    // Build sırasında backend çalışmıyor olabilir, bu normal
    // Production'da backend çalışacağı için sorun olmayacak
    if (process.env.NODE_ENV !== "production" && !process.env.NEXT_PHASE?.includes("build")) {
      console.error("Error fetching etkinlikler:", error);
    }
    // Fallback to empty array
  }
  
  return <EtkinliklerClient etkinlikler={etkinliklerList} />;
}

