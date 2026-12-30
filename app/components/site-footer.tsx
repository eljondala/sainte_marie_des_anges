import Image from "next/image";
import Link from "next/link";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import { FaTiktok, FaWhatsapp, FaXTwitter } from "react-icons/fa6";
import siteContent from "../../content/site.json";
import { safeExternalHref, safeLocalAssetPath } from "../../lib/site-content";

export default function SiteFooter() {
  return (
    <footer className="bg-blue-deep text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1.2fr_1fr_1fr] lg:px-10">
        <div>
          <div className="flex items-center gap-3">
            <Image
              src={safeLocalAssetPath(siteContent.brand.logo)}
              alt=""
              width={48}
              height={48}
              className="h-12 w-12 rounded-full bg-paper object-contain"
            />
            <p className="font-serif text-lg leading-tight">
              {siteContent.footer.province}
              <br />
              {siteContent.footer.subtitle}
            </p>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-6 text-white/70">
            {siteContent.footer.motto}
          </p>
        </div>
        <div>
          <h2 className="font-serif text-lg text-[#ead7bd]">{siteContent.footer.curiaTitle}</h2>
          <address className="mt-4 text-sm not-italic leading-6 text-white/75">
            {siteContent.footer.address.map((line) => (
              <span key={line}>
                {line}
                <br />
              </span>
            ))}
          </address>
        </div>
        <div>
          <h2 className="font-serif text-lg text-[#ead7bd]">{siteContent.footer.contactTitle}</h2>
          <div className="mt-4 flex flex-col items-start gap-3 text-sm text-white/75">
            <Link href={`mailto:${siteContent.footer.email}`} className="transition-colors hover:text-white">{siteContent.footer.email}</Link>
            <Link href={`tel:${siteContent.footer.phone.replace(/\s/g, "")}`} className="transition-colors hover:text-white">{siteContent.footer.phone}</Link>
          </div>
          <div aria-label="Réseaux sociaux" className="mt-5 flex items-center gap-4">
            <Link
              href={safeExternalHref(siteContent.footer.social.facebook)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="text-white transition-opacity hover:opacity-75"
            >
              <FaFacebookF size={20} aria-hidden="true" />
            </Link>
            <Link
              href={safeExternalHref(siteContent.footer.social.instagram)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-white transition-opacity hover:opacity-75"
            >
              <FaInstagram size={22} aria-hidden="true" />
            </Link>
            <Link
              href={safeExternalHref(siteContent.footer.social.youtube)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="text-white transition-opacity hover:opacity-75"
            >
              <FaYoutube size={22} aria-hidden="true" />
            </Link>
            <Link
              href={safeExternalHref(siteContent.footer.social.tiktok)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              className="text-white transition-opacity hover:opacity-75"
            >
              <FaTiktok size={20} aria-hidden="true" />
            </Link>
            <Link
              href={safeExternalHref(siteContent.footer.social.x)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
              className="text-white transition-opacity hover:opacity-75"
            >
              <FaXTwitter size={20} aria-hidden="true" />
            </Link>
            <Link
              href={safeExternalHref(siteContent.footer.social.whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="text-white transition-opacity hover:opacity-75"
            >
              <FaWhatsapp size={22} aria-hidden="true" />
            </Link>
          </div>
          <Link
            href={safeExternalHref(siteContent.footer.social.website)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block text-sm text-white/75 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white"
          >
            {siteContent.footer.websiteLabel}
          </Link>
        </div>
      </div>
      <div className="border-t border-white/15 px-5 py-4 text-center text-xs text-white/55">
        {siteContent.footer.copyright}
      </div>
    </footer>
  );
}
