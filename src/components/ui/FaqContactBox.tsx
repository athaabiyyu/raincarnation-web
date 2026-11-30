import { buildWhatsAppUrl } from "@/utils/whatsapp";

type FaqContactBoxProps = {
     whatsapp?: string;
     message?: string;
     className?: string;
};

export default function FaqContactBox({
     whatsapp,
     message = "Halo Admin Raincarnation, saya masih punya pertanyaan seputar layanan Anda.",
     className = "",
}: FaqContactBoxProps) {
     if (!whatsapp) return null;

     const waUrl = buildWhatsAppUrl(whatsapp, message);

     return (
          <div
               className={`mt-space-lg rounded-2xl border border-surface-container-high/50 bg-surface-container-lowest p-6 text-center shadow-2xs ${className}`}
          >
               <p className="font-body-md text-body-md text-on-surface">
                    Masih punya pertanyaan lain? Jangan ragu untuk{" "}
                    <a
                         href={waUrl}
                         target="_blank"
                         rel="noopener noreferrer"
                         className="font-bold text-primary transition-colors hover:text-primary/80 hover:underline"
                    >
                         menghubungi Admin kami via WhatsApp
                    </a>
               </p>
          </div>
     );
}