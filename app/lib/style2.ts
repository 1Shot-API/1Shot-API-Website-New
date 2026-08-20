export type Style2Sources = {
  png: string;
  avif: string | null;
  webp: string | null;
};

export function getStyle2Sources(): Style2Sources {
  return {
    png: "/images/home/style2-master.png",
    avif: "/images/home/style2-master.avif",
    webp: "/images/home/style2-master.webp",
  };
}
