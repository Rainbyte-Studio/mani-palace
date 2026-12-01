import React from 'react';
import { useApp } from '../../context/AppContext';
import { Mail, Phone, Clock, ShieldCheck, Globe } from 'lucide-react';
import { publicContact } from '../../data/publicContact';

export const ContactView: React.FC = () => {
  const { t } = useApp();

  return (
    <div className="bg-[#FAF9F6] py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#B49A70] font-semibold mb-3">
            <span className="w-5 h-[1px] bg-[#B49A70]" />
            <span>MANI PALACE · ΜΑΝΗ ΠΑΛΛΑΣ ΜΟΝΟΠΡΟΣΩΠΗ Ι.Κ.Ε.</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#202320] font-normal leading-tight">
            {t.contact.title}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#777A75] font-light leading-relaxed">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="max-w-3xl">
          
          {/* Left Column: Corporate Identity & Contact Details */}
          <div className="space-y-8">
            <div className="bg-white border border-[#E5E1DA] p-8 space-y-6">
              <h2 className="font-serif text-2xl text-[#202320] font-normal">
                {t.contact.directContact}
              </h2>

              <div className="space-y-4 text-xs text-[#202320]">
                {/* Official Domain */}
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 border border-[#E5E1DA] flex items-center justify-center text-[#B49A70] shrink-0">
                    <Globe className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-[#777A75] block font-semibold mb-0.5">
                      Domain
                    </span>
                    <span className="font-mono text-sm">
                      manipalace.com
                    </span>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 border border-[#E5E1DA] flex items-center justify-center text-[#B49A70] shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-[#777A75] block font-semibold mb-0.5">
                      {t.contact.phoneLabel}
                    </span>
                    <a href={publicContact.phoneHref} className="font-mono text-sm hover:text-[#B49A70]">
                      {publicContact.phone}
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 border border-[#E5E1DA] flex items-center justify-center text-[#B49A70] shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-[#777A75] block font-semibold mb-0.5">
                      Email
                    </span>
                    <a href={publicContact.emailHref} className="break-all text-sm hover:text-[#B49A70]">
                      {publicContact.email}
                    </a>
                  </div>
                </div>

                {/* Communication hours */}
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 border border-[#E5E1DA] flex items-center justify-center text-[#B49A70] shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-[#777A75] block font-semibold mb-0.5">
                      {t.contact.hours}
                    </span>
                    <span className="leading-relaxed text-[#777A75]">
                      {t.contact.hoursText}
                    </span>
                  </div>
                </div>
              </div>

            </div>

            {/* Official Corporate Registry Card */}
            <div className="p-6 bg-[#F2F0EB] border border-[#E5E1DA] space-y-3 text-xs">
              <div className="flex items-center gap-2 text-[#202320] font-semibold">
                <ShieldCheck className="w-4 h-4 text-[#B49A70]" />
                <span>ΜΑΝΗ ΠΑΛΛΑΣ ΜΟΝΟΠΡΟΣΩΠΗ Ι.Κ.Ε.</span>
              </div>
              <div className="flex flex-wrap items-center gap-4 pt-1 font-mono text-xs text-[#202320]">
                <span>Α.Φ.Μ.: <strong>801410664</strong></span>
                <span>·</span>
                <span>Αρ.ΓΕΜΗ: <strong>156223083300</strong></span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
