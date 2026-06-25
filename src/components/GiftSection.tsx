import { useState, ReactNode } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CreditCard, Copy, Check, Gift, MapPin } from "lucide-react";

interface AccountDetails {
  id: string;
  bankName: string;
  accountNumber: string;
  accountHolder: string;
  icon: ReactNode;
}

export default function GiftSection() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const accounts: AccountDetails[] = [
    {
      id: "bca",
      bankName: "Mempelai Pria: Bank BCA",
      accountNumber: "3124029183",
      accountHolder: "Raden Hardjowibowo",
      icon: <CreditCard className="w-5 h-5 text-gold" />,
    },
    {
      id: "mandiri",
      bankName: "Mempelai Wanita: Bank Mandiri",
      accountNumber: "137002388102",
      accountHolder: "Ayu Kartika Syahputra",
      icon: <CreditCard className="w-5 h-5 text-gold" />,
    },
  ];

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => {
      setCopiedId(null);
    }, 2000);
  };

  return (
    <section id="gift" className="py-20 md:py-28 bg-bg relative overflow-hidden">
      {/* Repeating Batik motif bg */}
      <div className="absolute inset-0 batik-pattern-bg pointer-events-none opacity-[0.03] mix-blend-multiply"></div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Header pattern */}
        <div className="text-center mb-14">
          <p className="text-xs text-muted uppercase tracking-[0.3em]">
            TANDA KASIH
          </p>
          <h3 className="font-display text-3xl md:text-4xl text-maroon mt-2 font-medium">
            Wedding <span className="italic">Gift</span>
          </h3>
          <div className="w-12 h-[1px] bg-gold mx-auto mt-4"></div>
        </div>

        {/* Polished Letter of invitation details */}
        <div className="text-center max-w-xl mx-auto mb-12 font-body text-xs md:text-sm text-muted leading-relaxed">
          <p>
            Doa restu Anda merupakan karunia terindah dan paling berharga bagi kehidupan pernikahan kami. Namun, apabila Anda berniat mengungkapkan tanda kasih secara digital, Anda dapat menyalurkannya melalui rekening transfer atau alamat pengiriman kado di bawah ini.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch max-w-3xl mx-auto">
          
          {/* Loop accounts */}
          {accounts.map((acc) => (
            <motion.div
              key={acc.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-surface/90 border border-stroke rounded-2xl p-6 md:p-8 flex flex-col justify-between shadow-sm hover:shadow-md transition-all duration-300 relative"
            >
              {/* Corner decorative accent */}
              <div className="absolute top-0 right-0 w-8 h-8 pointer-events-none opacity-20 text-gold">
                <svg viewBox="0 0 10 10" className="w-full h-full">
                  <path d="M 0,0 L 10,0 L 10,10 Z" fill="currentColor" />
                </svg>
              </div>

              <div className="font-body">
                <div className="flex items-center gap-3 text-maroon mb-4">
                  <div className="p-2 rounded-lg bg-bg/80 border border-stroke">
                    {acc.icon}
                  </div>
                  <h4 className="font-bold text-xs md:text-sm uppercase tracking-wider">
                    {acc.bankName}
                  </h4>
                </div>

                <div className="my-4 p-4 rounded-xl bg-bg/70 border border-stroke/60 text-center select-all font-mono text-lg md:text-xl font-bold tracking-wider text-text-primary">
                  {acc.accountNumber}
                </div>

                <div className="text-center">
                  <p className="text-[10px] text-muted uppercase tracking-wider">Atas Nama Penerima</p>
                  <p className="font-display italic text-base md:text-lg text-maroon font-semibold mt-0.5">
                    {acc.accountHolder}
                  </p>
                </div>
              </div>

              {/* Action: Copy Account Number */}
              <button
                onClick={() => handleCopy(acc.id, acc.accountNumber)}
                className="mt-6 flex items-center justify-center gap-2 py-2 px-4 rounded-full border border-gold text-maroon bg-bg hover:bg-maroon hover:text-white hover:border-maroon text-xs font-semibold tracking-wider transition-all duration-300 cursor-pointer shadow-sm relative overflow-hidden"
              >
                {copiedId === acc.id ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500 animate-pulse" />
                    <span className="text-emerald-500">NOMOR TERSALIN!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-gold" />
                    <span>SALIN REKENING</span>
                  </>
                )}
              </button>
            </motion.div>
          ))}

        </div>

        {/* Third Card: Physical Gift Box shipping option */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-8 max-w-3xl mx-auto bg-surface/90 border border-stroke rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col md:flex-row items-center justify-between gap-6 relative"
        >
          <div className="flex items-center gap-4 text-left font-body">
            <div className="p-3.5 rounded-xl bg-bg/80 border border-stroke shrink-0 text-maroon">
              <Gift className="w-6 h-6 text-gold" />
            </div>
            <div>
              <h4 className="font-display font-semibold italic text-base text-maroon">
                Kirim Kado / Bingkisan Fisik
              </h4>
              <p className="text-xs text-muted leading-relaxed mt-1">
                Kawasan Rumah Dinas, Galeri Batik Kraton Barat No. 12, Kota Yogyakarta, DI Yogyakarta 55132 (u.p. Raden Hardjowibowo)
              </p>
            </div>
          </div>

          <button
            onClick={() =>
              handleCopy(
                "gift-address",
                "Galeri Batik Kraton Barat No. 12, Yogyakarta (u.p. Raden Hardjowibowo)"
              )
            }
            className="w-full md:w-auto px-5 py-2.5 rounded-full border border-gold bg-bg text-maroon hover:bg-maroon hover:text-white hover:border-maroon text-xs font-semibold tracking-wider transition-all duration-300 cursor-pointer shrink-0"
          >
            {copiedId === "gift-address" ? (
              <span className="text-emerald-500 flex items-center gap-1.5 justify-center">
                <Check className="w-3.5 h-3.5 text-emerald-500" />
                ALAMAT TERSALIN!
              </span>
            ) : (
              <span className="flex items-center gap-1.5 justify-center">
                <MapPin className="w-3.5 h-3.5 text-gold" />
                SALIN ALAMAT KIRIM
              </span>
            )}
          </button>
        </motion.div>

      </div>
    </section>
  );
}
