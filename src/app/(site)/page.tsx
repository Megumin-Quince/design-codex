import { GalleryClient } from "@/components/GalleryClient";
import { getAllStyles } from "@/lib/styles";

export default function HomePage() {
  const styles = getAllStyles();
  return <GalleryClient styles={styles} />;
}
