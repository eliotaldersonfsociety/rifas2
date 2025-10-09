import {
  FacebookIcon,
  InstagramIcon,
  YouTubeIcon,
  TikTokIcon,
  WhatsAppIcon,
  KickIcon,
} from "@/utils/FacebookIcon";

export function Footer() {
  return (
    <footer className="mt-12 text-center">
      {/* Iconos sociales */}
      <div className="flex justify-center flex-wrap gap-3 sm:gap-5 mb-6">
        {[
          { href: "https://facebook.com/rifaloscuatrofantasticos", Icon: FacebookIcon, color: "from-blue-600 to-blue-400" },
          { href: "https://instagram.com/rifaloscuatrofantasticos", Icon: InstagramIcon, color: "from-pink-500 to-yellow-400" },
          { href: "https://youtube.com/rifasloscuatrofantasticos", Icon: YouTubeIcon, color: "from-red-600 to-red-400" },
          { href: "https://www.tiktok.com/@rifaloscuatrofantasticos", Icon: TikTokIcon, color: "from-cyan-400 to-pink-500" },
          { href: "https://wa.me/17863728246", Icon: WhatsAppIcon, color: "from-green-500 to-emerald-400" },
          { href: "https://kick.com/rifaloscuatrofantasticos", Icon: KickIcon, color: "from-lime-400 to-green-500" },
        ].map(({ href, Icon, color }, i) => (
          <a
            key={i}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={`bg-gradient-to-tr ${color} p-[1px] sm:p-[2px] rounded-full hover:scale-110 transition-transform`}
          >
            <div className="bg-black rounded-full p-1 sm:p-2 flex items-center justify-center">
              <Icon />
            </div>
          </a>
        ))}
      </div>

      {/* Derechos reservados */}
      <p className="text-gray-500 text-xs">
        © {new Date().getFullYear()} Rifas Los Cuatro Fantásticos. Todos los
        derechos reservados.
      </p>
    </footer>
  );
}
