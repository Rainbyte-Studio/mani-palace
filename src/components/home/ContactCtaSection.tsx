import React from 'react';
import { useApp } from '../../context/AppContext';
import { Mail, Phone } from 'lucide-react';
import { publicContact } from '../../data/publicContact';

export const ContactCtaSection: React.FC = () => {
  const { t, navigateTo } = useApp();

  return (
    <section className="py-20 sm:py-24 bg-[#F2F0EB]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#B49A70] font-semibold">
          <span className="w-5 h-[1px] bg-[#B49A70]" />
          <span>ΜΑΝΗ ΠΑΛΛΑΣ ΜΟΝΟΠΡΟΣΩΠΗ Ι.Κ.Ε.</span>
          <span className="w-5 h-[1px] bg-[#B49A70]" />
        </div>

        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#202320] font-normal leading-tight">
          {t.contact.title}
        </h2>

        <p className="text-base text-[#777A75] font-light max-w-2xl mx-auto leading-relaxed">
          {t.contact.subtitle}
        </p>

        <div className="pt-4 flex flex-wrap justify-center gap-4">
          <a
            href={publicContact.phoneHref}
            className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-[#202320] hover:bg-[#323632] transition-colors"
          >
            <Phone className="w-4 h-4 text-[#B49A70] shrink-0" />
            {publicContact.phone}
          </a>
          <a
            href={publicContact.emailHref}
            className="inline-flex max-w-full items-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#202320] bg-white border border-[#E5E1DA] hover:border-[#B49A70] transition-colors"
          >
            <Mail className="w-4 h-4 text-[#B49A70] shrink-0" />
            <span className="break-all">{publicContact.email}</span>
          </a>

          <button
            onClick={() => navigateTo('about')}
            className="inline-flex items-center gap-2 px-8 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#202320] bg-[#FAF9F6] hover:bg-white border border-[#E5E1DA] hover:border-[#B49A70]/60 transition-colors"
          >
            <span>{t.nav.about}</span>
          </button>
        </div>
      </div>
    </section>
  );
};
