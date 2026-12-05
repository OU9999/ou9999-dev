const FooterBrushFrame = () => {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 border-8 border-solid border-transparent opacity-[0.58] grayscale [border-image-repeat:stretch] [border-image-slice:22] [border-image-source:url('/imgs/header/header-brush-frame-mobile-v1.webp')] [border-image-width:8px] md:border-[12px] md:[border-image-slice:52] md:[border-image-source:url('/imgs/header/header-brush-frame-desktop-v1.webp')] md:[border-image-width:12px]"
      data-testid="footer-brush-frame"
    />
  );
};

export { FooterBrushFrame };
