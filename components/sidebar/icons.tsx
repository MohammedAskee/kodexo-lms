import { SiGithub, SiGoogle, type IconType } from "@icons-pack/react-simple-icons";

type BrandIconProps = React.ComponentProps<IconType>;

export function GitHubIcon({ className = "size-4", ...props }: BrandIconProps) {
  return <SiGithub className={className} {...props} />;
}

export function GoogleIcon({ className = "size-4", ...props }: BrandIconProps) {
  return <SiGoogle className={className} {...props} />;
}
