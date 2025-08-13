"use client";

import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LanguageSwitcher } from "@/components/language-switcher";
import { type Language, translations } from "@/lib/i18n";

export default function PrivacyPage() {
  const [lang, setLang] = useState<Language>("en");
  const t = translations[lang];

  const goBack = () => {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      window.location.href = "/";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-4 md:py-8 px-4">
      {/* Language Switcher */}
      <div className="fixed top-2 right-2 md:top-4 md:right-4 z-50">
        <LanguageSwitcher currentLang={lang} onLanguageChange={setLang} />
      </div>

      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="mb-8 md:mb-12">
          <div className="flex items-center justify-between mb-4 md:mb-6">
            <Button variant="ghost" onClick={goBack}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              {lang === 'ru' ? 'Назад' : 'Back'}
            </Button>
            <div className="inline-flex items-center px-3 md:px-4 py-1.5 md:py-2 bg-gray-100 dark:bg-gray-800 rounded-full">
              <span className="text-gray-600 dark:text-gray-400 text-xs md:text-sm font-medium">
                {t.privacy.legalDocument}
              </span>
            </div>
          </div>
          <div className="text-center">
            <h1 className="text-xl md:text-2xl lg:text-3xl  text-gray-900 dark:text-white mb-2 md:mb-3">
              {t.privacy.title}
            </h1>
            <p className="text-gray-600 dark:text-gray-300 text-xs md:text-sm">
              {t.privacy.lastUpdated}
            </p>
          </div>
        </div>

        {/* Content */}
        <main className="bg-white dark:bg-gray-800 rounded-xl md:rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="p-4 md:p-8 lg:p-12 prose prose-sm md:prose-base prose-gray dark:prose-invert max-w-none prose-headings:text-gray-900 dark:prose-headings:text-white prose-h2:text-lg md:text-xl prose-h2: prose-h2:mb-3 md:prose-h2:mb-4 prose-h2:mt-6 md:prose-h2:mt-8 prose-h3:text-sm md:text-base prose-h3:font-semibold prose-h3:mb-2 md:prose-h3:mb-3 prose-h3:mt-4 md:prose-h3:mt-6 prose-p:text-gray-700 dark:prose-p:text-gray-300 prose-p:leading-relaxed prose-p:mb-3 md:prose-p:mb-4 prose-li:text-gray-700 dark:prose-li:text-gray-300 prose-li:mb-1 md:prose-li:mb-1.5 prose-ul:space-y-1 md:prose-ul:space-y-1.5 prose-strong:text-gray-900 dark:prose-strong:text-white">
            
            <h2 className="mt-0 mb-6">{t.privacy.sections.general.title}</h2>
            <p className="mb-8 leading-relaxed">{t.privacy.sections.general.content}</p>

            <h2 className="mt-12 mb-6">{t.privacy.sections.company.title}</h2>
            <div className="bg-gray-50 dark:bg-gray-800/50 p-4 md:p-6 rounded-lg border border-gray-200 dark:border-gray-700 not-prose mb-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                <div>
                  <span className="text-xs font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wide">{t.privacy.sections.company.dataController}</span>
                  <p className="text-gray-900 dark:text-white font-medium mt-1">{t.privacy.sections.company.dataControllerValue}</p>
                </div>
                <div>
                  <span className="text-xs font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wide">{t.privacy.sections.company.dpo}</span>
                  <p className="text-gray-900 dark:text-white font-medium mt-1">{t.privacy.sections.company.dpoValue}</p>
                </div>
                <div>
                  <span className="text-xs font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wide">{t.privacy.sections.company.phone}</span>
                  <p className="text-gray-900 dark:text-white font-medium mt-1">{t.privacy.sections.company.phoneValue}</p>
                </div>
                <div>
                  <span className="text-xs font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wide">{t.privacy.sections.company.email}</span>
                  <p className="text-gray-900 dark:text-white font-medium mt-1">{t.privacy.sections.company.emailValue}</p>
                </div>
                <div className="md:col-span-2">
                  <span className="text-xs font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wide">{t.privacy.sections.company.address}</span>
                  <p className="text-gray-900 dark:text-white font-medium mt-1">{t.privacy.sections.company.addressValue}</p>
                </div>
              </div>
            </div>

            <h2 className="mt-12 mb-6">{t.privacy.sections.dataCollection.title}</h2>
            <h3 className="mt-8 mb-4">{t.privacy.sections.dataCollection.userProvided.title}</h3>
            <ul className="mb-6 space-y-2">
              {t.privacy.sections.dataCollection.userProvided.items.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
            
            <h3 className="mt-8 mb-4">{t.privacy.sections.dataCollection.autoCollected.title}</h3>
            <ul className="mb-6 space-y-2">
              {t.privacy.sections.dataCollection.autoCollected.items.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>

            <h2 className="mt-12 mb-6">{t.privacy.sections.dataUsage.title}</h2>
            <ul className="mb-8 space-y-2">
              {t.privacy.sections.dataUsage.items.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>

            <h2 className="mt-12 mb-6">{t.privacy.sections.dataSharing.title}</h2>
            <p className="mb-6 leading-relaxed">{t.privacy.sections.dataSharing.content}</p>
            <ul className="mb-8 space-y-2">
              {t.privacy.sections.dataSharing.items.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>

            <h2 className="mt-12 mb-6">{t.privacy.sections.dataSecurity.title}</h2>
            <ul className="mb-8 space-y-2">
              {t.privacy.sections.dataSecurity.items.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>

            <h2 className="mt-12 mb-6">{t.privacy.sections.dataRetention.title}</h2>
            <p className="mb-8 leading-relaxed">{t.privacy.sections.dataRetention.content}</p>

            <h2 className="mt-12 mb-6">{t.privacy.sections.userRights.title}</h2>
            <ul className="mb-8 space-y-2">
              {t.privacy.sections.userRights.items.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>

            <h2 className="mt-12 mb-6">{t.privacy.sections.cookies.title}</h2>
            <p className="mb-8 leading-relaxed">{t.privacy.sections.cookies.content}</p>

            <h2 className="mt-12 mb-6">{t.privacy.sections.childrenPrivacy.title}</h2>
            <p className="mb-8 leading-relaxed">{t.privacy.sections.childrenPrivacy.content}</p>

            <h2 className="mt-12 mb-6">{t.privacy.sections.internationalTransfers.title}</h2>
            <p className="mb-8 leading-relaxed">{t.privacy.sections.internationalTransfers.content}</p>

            <h2 className="mt-12 mb-6">{t.privacy.sections.gdprRights.title}</h2>
            <p className="mb-8 leading-relaxed">{t.privacy.sections.gdprRights.content}</p>

            <h2 className="mt-12 mb-6">{t.privacy.sections.policyChanges.title}</h2>
            <p className="mb-8 leading-relaxed">{t.privacy.sections.policyChanges.content}</p>

            <h2 className="mt-12 mb-6">{t.privacy.sections.contactInfo.title}</h2>
            <p className="mb-6 leading-relaxed">{t.privacy.sections.contactInfo.content}</p>
            <div className="bg-gray-50 dark:bg-gray-800/50 p-4 md:p-6 rounded-lg border border-gray-200 dark:border-gray-700 not-prose mb-8">
              <div className="space-y-3">
                <div>
                  <span className="text-xs font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wide">{t.privacy.sections.contactInfo.email}</span>
                  <p className="text-gray-900 dark:text-white font-medium mt-1">{t.privacy.sections.contactInfo.emailValue}</p>
                </div>
                <div>
                  <span className="text-xs font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wide">{t.privacy.sections.contactInfo.address}</span>
                  <p className="text-gray-900 dark:text-white font-medium mt-1">{t.privacy.sections.contactInfo.addressValue}</p>
                </div>
              </div>
            </div>

          </div>
          
          {/* Footer */}
          <div className="bg-gray-50 dark:bg-gray-900 p-4 md:p-6 mt-6 md:mt-8">
            <div className="text-center">
              <p className="text-gray-600 dark:text-gray-400 text-xs md:text-sm mb-2">
                {t.privacy.footerQuestion}
              </p>
              <p className="text-gray-800 dark:text-gray-200 text-xs md:text-sm font-medium">
                {t.privacy.footerContact} <span className="text-blue-600 dark:text-blue-400">{t.privacy.sections.company.emailValue}</span>
              </p>
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}