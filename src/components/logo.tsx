import logoGif from "@/assets/logo.gif";

export const Logo = (props: React.ImgHTMLAttributes<HTMLImageElement>) => (
	<img src={logoGif} alt="Arul Jothi Motorcycles Logo" {...props} />
);
