import Image from "next/image";

// Gambar yang tampil diatur CSS, jadi langsung sesuai tema sejak awal dimuat
const ThemeImage = ({ light, dark, alt = "", className = "" }) => (
  <>
    <Image src={light} alt={alt} className={`${className} dark:hidden`} />
    <Image src={dark} alt={alt} className={`${className} hidden dark:block`} />
  </>
);

export default ThemeImage;
