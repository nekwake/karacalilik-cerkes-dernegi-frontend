"use client";

import React, { useState } from "react";
import { Container } from "../components/common/Container";
import { GalleryImage } from "../components/gallery/GalleryImage";
import { ImageLightbox } from "../components/gallery/ImageLightbox";

interface GaleriItem {
  img: string;
  alt: string;
}

interface GaleriClientProps {
  images: GaleriItem[];
}

export function GaleriClient({ images }: GaleriClientProps) {
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => {
    setSelectedImageIndex(index);
  };

  const closeLightbox = () => {
    setSelectedImageIndex(null);
  };

  const goToPrevious = () => {
    if (selectedImageIndex !== null && selectedImageIndex > 0) {
      setSelectedImageIndex(selectedImageIndex - 1);
    }
  };

  const goToNext = () => {
    if (selectedImageIndex !== null && selectedImageIndex < images.length - 1) {
      setSelectedImageIndex(selectedImageIndex + 1);
    }
  };

  const currentImage =
    selectedImageIndex !== null ? images[selectedImageIndex] : null;

  return (
    <>
      <Container>
        <div className="py-8 md:py-10">
          <h1 className="mb-6 md:mb-8 text-center text-3xl font-bold text-[var(--krcgreen)] md:text-4xl">
            Galeri
          </h1>
          {images.length === 0 ? (
            <p className="text-center text-gray-500">Henüz galeri resmi bulunmamaktadır.</p>
          ) : (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 md:px-0 px-3 mb-8">
              {images.map((galeri, index) => (
                <GalleryImage
                  key={index}
                  src={galeri.img}
                  alt={galeri.alt}
                  onClick={() => openLightbox(index)}
                  index={index}
                />
              ))}
            </div>
          )}
        </div>
      </Container>

      {currentImage && (
        <ImageLightbox
          image={currentImage.img}
          alt={currentImage.alt}
          isOpen={selectedImageIndex !== null}
          onClose={closeLightbox}
          onPrevious={selectedImageIndex! > 0 ? goToPrevious : undefined}
          onNext={
            selectedImageIndex! < images.length - 1 ? goToNext : undefined
          }
          hasPrevious={selectedImageIndex! > 0}
          hasNext={selectedImageIndex! < images.length - 1}
        />
      )}
    </>
  );
}

