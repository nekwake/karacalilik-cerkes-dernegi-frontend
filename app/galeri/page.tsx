import React from "react";
import { Container } from "../components/common/Container";
import { galeriAPI, etkinliklerAPI } from "../../lib/api";
import { GaleriClient } from "./GaleriClient";

export default async function Galeri() {
  // Fetch galeri images from API
  let galeriImages: any[] = [];
  let etkinlikImages: any[] = [];
  
  try {
    const galeriResponse = await galeriAPI.getAll();
    if (galeriResponse.success) {
      galeriImages = galeriResponse.data.map((item: any) => ({
        img: item.img,
        alt: item.alt,
      }));
    }
  } catch (error: any) {
    // Build sırasında backend çalışmıyor olabilir, bu normal
    if (process.env.NODE_ENV !== "production" && !process.env.NEXT_PHASE?.includes("build")) {
      console.error("Error fetching galeri:", error);
    }
  }

  try {
    const etkinliklerResponse = await etkinliklerAPI.getAll();
    if (etkinliklerResponse.success) {
      etkinliklerResponse.data.forEach((etkinlik: any) => {
        // Add main image if imgInGallery is true
        if (etkinlik.imgInGallery && etkinlik.img) {
          etkinlikImages.push({
            img: etkinlik.img,
            alt: etkinlik.title,
          });
        }
        // Add additional images if additionalImagesInGallery is true
        if (etkinlik.additionalImagesInGallery && etkinlik.additionalImages) {
          etkinlik.additionalImages.forEach((img: string) => {
            etkinlikImages.push({
              img: img,
              alt: etkinlik.title,
            });
          });
        }
      });
    }
  } catch (error: any) {
    // Build sırasında backend çalışmıyor olabilir, bu normal
    if (process.env.NODE_ENV !== "production" && !process.env.NEXT_PHASE?.includes("build")) {
      console.error("Error fetching etkinlikler for galeri:", error);
    }
  }

  // Combine all images
  const allImages = [...etkinlikImages, ...galeriImages];

  return <GaleriClient images={allImages} />;
}
