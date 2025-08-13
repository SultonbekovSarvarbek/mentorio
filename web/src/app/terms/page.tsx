"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LanguageSwitcher } from "@/components/language-switcher";
import { type Language, translations } from "@/lib/i18n";

export default function TermsPage() {
  const [lang, setLang] = useState<Language>("en");
  const t = translations[lang];

  const goBack = () => {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      window.location.href = '/';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Language Switcher */}
      <div className="fixed top-2 right-2 md:top-4 md:right-4 z-50">
        <LanguageSwitcher currentLang={lang} onLanguageChange={setLang} />
      </div>

      <div className="container mx-auto max-w-5xl px-4 py-6 md:py-12">
        {/* Header */}
        <div className="mb-8 md:mb-12">
          <div className="flex items-center justify-between mb-4 md:mb-6">
            <Button variant="ghost" onClick={goBack}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              {lang === 'ru' ? 'Назад' : 'Back'}
            </Button>
            <div className="inline-flex items-center px-3 md:px-4 py-1.5 md:py-2 bg-gray-100 dark:bg-gray-800 rounded-full">
              <span className="text-gray-600 dark:text-gray-400 text-xs md:text-sm font-medium">
                {t.terms.legalDocument}
              </span>
            </div>
          </div>
          <div className="text-center">
            <h1 className="text-xl md:text-2xl lg:text-3xl  text-gray-900 dark:text-white mb-2 md:mb-3">
              {t.terms.title}
            </h1>
            <p className="text-gray-600 dark:text-gray-300 text-xs md:text-sm">
              {t.terms.lastUpdated}
            </p>
          </div>
        </div>

        {/* Content */}
        <main className="bg-white dark:bg-gray-800 rounded-xl md:rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="p-4 md:p-8 lg:p-12 prose prose-sm md:prose-base prose-gray dark:prose-invert max-w-none prose-headings:text-gray-900 dark:prose-headings:text-white prose-h2:text-lg md:text-xl prose-h2: prose-h2:mb-3 md:prose-h2:mb-4 prose-h2:mt-6 md:prose-h2:mt-8 prose-h3:text-sm md:text-base prose-h3:font-semibold prose-h3:mb-2 md:prose-h3:mb-3 prose-h3:mt-4 md:prose-h3:mt-6 prose-p:text-gray-700 dark:prose-p:text-gray-300 prose-p:leading-relaxed prose-p:mb-3 md:prose-p:mb-4 prose-li:text-gray-700 dark:prose-li:text-gray-300 prose-li:mb-1 md:prose-li:mb-1.5 prose-ul:space-y-1 md:prose-ul:space-y-1.5 prose-strong:text-gray-900 dark:prose-strong:text-white">
          {lang === 'ru' ? (
            <>
              <h2 className="mt-0 mb-6">1. Общие положения</h2>
              <p className="mb-8 leading-relaxed">
                Настоящие Условия предзаказа (далее — «Условия») регулируют отношения между 
                ООО «YODDA» (далее — «Компания») и пользователем (далее — «Покупатель») 
                при оформлении предзаказа на продукт Mentorio Solo.
              </p>

              <h2 className="mt-12 mb-6">2. Сведения о Компании</h2>
              <div className="bg-gray-50 dark:bg-gray-800/50 p-4 md:p-6 rounded-lg border border-gray-200 dark:border-gray-700 not-prose">
                <div className="grid md:grid-cols-2 gap-4 md:gap-8">
                  <div className="space-y-4 md:space-y-6">
                    <div>
                      <span className="text-xs font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wide">Полное наименование</span>
                      <p className="text-sm text-gray-900 dark:text-white font-medium mt-1">Общество с ограниченной ответственностью «YODDA»</p>
                    </div>
                    <div>
                      <span className="text-xs font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wide">Учредитель</span>
                      <p className="text-sm text-gray-900 dark:text-white font-medium mt-1">СУЛТОНБЕКОВ САРВАРБЕК АЛИЖОН ЎҒЛИ</p>
                    </div>
                  </div>
                  <div className="space-y-4 md:space-y-6">
                    <div>
                      <span className="text-xs font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wide">Телефон</span>
                      <p className="text-sm text-gray-900 dark:text-white mt-1">+998 94 044 45 81</p>
                    </div>
                    <div>
                      <span className="text-xs font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wide">E-mail</span>
                      <p className="text-sm text-gray-900 dark:text-white mt-1">sarvarsarvar944@gmail.com</p>
                    </div>
                  </div>
                </div>
                <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
                  <span className="text-xs font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wide">Адрес</span>
                  <p className="text-sm text-gray-900 dark:text-white font-medium mt-1">Республика Узбекистан, г. Ташкент</p>
                </div>
              </div>

              <h2 className="mt-12 mb-6">3. Предмет предзаказа</h2>
              <p className="mb-8 leading-relaxed">
                Предзаказ предоставляет Покупателю, после запуска продукта, доступ к «Mentorio Solo» 
                по тарифу Solo на 1 (один) месяц. Сумма предзаказа в размере 19 долларов США засчитывается 
                как кредит в счёт оплаты первого месяца. Дальнейшее использование продукта требует 
                активной подписки на выбранный тарифный план.
              </p>

              <h2 className="mt-12 mb-6">4. Цена и порядок оплаты</h2>
              <div className="bg-gray-50 dark:bg-gray-800/50 p-3 md:p-4 rounded-lg border border-gray-200 dark:border-gray-700 not-prose mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
                  <span className="text-gray-700 dark:text-gray-300 font-semibold">Цена предзаказа</span>
                </div>
                <p className="text-xl  text-gray-900 dark:text-white">$19 USD</p>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Девятнадцать долларов США</p>
              </div>
              <p className="mb-6 leading-relaxed">4.1. Цена предзаказа: 19 (девятнадцать) долларов США.</p>
              <p className="mb-6 leading-relaxed">4.2. Оплата производится в полном объёме при оформлении предзаказа через платёжного провайдера Polar. Компания не хранит реквизиты банковских карт.</p>
              <p className="mb-8 leading-relaxed">4.3. Цена указана в USD; возможна конвертация банком Покупателя и/или взимание комиссий платёжных систем. Налоги (если применимы) могут добавляться согласно законодательству соответствующей юрисдикции.</p>

              <h2 className="mt-12 mb-6">5. Срок предоставления доступа</h2>
              <div className="bg-gray-50 dark:bg-gray-800/50 p-4 md:p-6 rounded-lg border border-gray-200 dark:border-gray-700 not-prose mb-4">
                <div className="space-y-3 md:space-y-4">
                  <div className="flex items-center gap-3 md:gap-4">
                    <div className="flex-shrink-0 w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-white text-sm ">1</div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">0-6 месяцев</p>
                      <p className="text-gray-600 dark:text-gray-400 text-xs">Предоставление доступа к продукту</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 md:gap-4">
                    <div className="flex-shrink-0 w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center text-white text-sm ">2</div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">6+ месяцев</p>
                      <p className="text-gray-600 dark:text-gray-400 text-xs">Возможность запроса полного возврата</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 md:gap-4">
                    <div className="flex-shrink-0 w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center text-white text-sm ">3</div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">12+ месяцев</p>
                      <p className="text-gray-600 dark:text-gray-400 text-xs">Автоматический полный возврат</p>
                    </div>
                  </div>
                </div>
              </div>
              <p className="mb-6 leading-relaxed">5.1. Доступ к продукту предоставляется в течение 6 месяцев с даты оплаты предзаказа.</p>
              <p className="mb-6 leading-relaxed">5.2. Если доступ не предоставлен к истечению 6 месяцев, Покупатель вправе запросить полный возврат.</p>
              <p className="mb-8 leading-relaxed">5.3. Если доступ не предоставлен к истечению 12 месяцев, Компания осуществляет автоматический полный возврат.</p>

              <h2 className="mt-12 mb-6">6. Права и обязанности сторон</h2>
              <h3 className="mt-8 mb-4">6.1. Компания обязуется:</h3>
              <ul>
                <li>a) предоставить доступ в сроки, указанные в п. 5;</li>
                <li>b) обеспечивать техническую поддержку в разумных пределах;</li>
                <li>c) уведомлять Покупателя о готовности продукта по указанному e-mail.</li>
              </ul>

              <h3 className="mt-8 mb-4">6.2. Покупатель обязуется:</h3>
              <ul className="mb-6 space-y-2">
                <li>a) произвести оплату предзаказа;</li>
                <li>b) предоставить актуальный e-mail и иные необходимые данные;</li>
                <li>c) использовать продукт в соответствии с Условиями и политиками Компании.</li>
              </ul>

              <h3 className="mt-8 mb-4">6.3. Fair use.</h3>
              <p className="mb-8 leading-relaxed">
                Компания вправе устанавливать разумные ограничения использования (например, лимиты обращений к ИИ, 
                скорости, объёма хранилища), публикуемые на странице тарифов/в справке. Нарушения (включая злоупотребления, 
                автоматизированные накрутки запросов, незаконный контент) могут приводить к временным ограничениям 
                или прекращению доступа.
              </p>

              <h2 className="mt-12 mb-6">7. Политика возвратов</h2>
              <h3 className="mt-8 mb-4">7.1. Покупатель может запросить полный возврат:</h3>
              <ul className="mb-6 space-y-2">
                <li>a) в течение 14 дней с момента оплаты (безусловно);</li>
                <li>b) в любой момент до фактического предоставления доступа;</li>
                <li>c) в случаях, указанных в п. 5.2–5.3;</li>
                <li>d) при технической невозможности разработки/запуска продукта.</li>
              </ul>
              <p className="mb-6 leading-relaxed">7.2. Возвраты осуществляются через Polar в течение до 10 рабочих дней с момента одобрения запроса.</p>
              <p className="mb-8 leading-relaxed">7.3. Комиссии платёжных провайдеров, если они удержаны провайдером и не подлежат возврату, могут быть вычтены из суммы возврата — Компания приложит усилия для возврата полной суммы.</p>

              <h2 className="mt-12 mb-6">8. Персональные данные и коммуникации</h2>
              <p className="mb-6 leading-relaxed">
                8.1. Обработка персональных данных осуществляется в соответствии с{' '}
                <Link href="/privacy" className="text-blue-600 hover:text-blue-700">Политикой конфиденциальности</Link> Компании.
              </p>
              <p className="mb-8 leading-relaxed">8.2. Покупатель соглашается на получение e-mail-уведомлений по поводу статуса предзаказа, прогресса разработки, предоставления доступа и вопросов поддержки.</p>

              <h2 className="mt-12 mb-6">9. Интеллектуальная собственность</h2>
              <p className="mb-8 leading-relaxed">
                Все права на продукт, его код, контент и материалы принадлежат Компании и/или её лицензиарам. 
                Покупателю предоставляется неисключительная, непередаваемая лицензия на доступ и использование в рамках Условий.
              </p>

              <h2 className="mt-12 mb-6">10. Ответственность</h2>
              <p className="mb-8 leading-relaxed">
                Максимальная ответственность Компании перед Покупателем по любым требованиям, связанным с предзаказом, 
                ограничивается суммой, уплаченной Покупателем за предзаказ. Компания не отвечает за косвенные убытки, 
                упущенную выгоду, перебои связи и услуги третьих лиц.
              </p>

              <h2 className="mt-12 mb-6">11. Возраст и правоспособность</h2>
              <p className="mb-8 leading-relaxed">Оформляя предзаказ, Покупатель подтверждает возраст 18+ и наличие права совершать оплату.</p>

              <h2 className="mt-12 mb-6">12. Применимое право и порядок разрешения споров</h2>
              <p className="mb-8 leading-relaxed">
                Условия регулируются законодательством Республики Узбекистан. Споры разрешаются путём переговоров, 
                при недостижении соглашения — в судах г. Ташкента по подсудности, установленной законом.
              </p>

              <h2 className="mt-12 mb-6">13. Изменение Условий</h2>
              <p className="mb-8 leading-relaxed">
                Компания может обновлять Условия, уведомляя Покупателей не менее чем за 30 дней (e-mail и/или публикация на сайте). 
                Для уже совершённых предзаказов действуют условия на момент оплаты, если иное не согласовано с Покупателем 
                (либо Покупателю предлагается возврат).
              </p>

              <h2 className="mt-12 mb-6">14. Язык Условий</h2>
              <p className="mb-8 leading-relaxed">Условия опубликованы на русском и английском языках. В случае расхождений приоритет имеет русская версия.</p>

              <h2 className="mt-12 mb-6">15. Контакты</h2>
              <p className="mb-8 leading-relaxed">ООО «YODDA» — E-mail: sarvarsarvar944@gmail.com, Тел.: +998 94 044 45 81.</p>
            </>
          ) : (
            <>
              <h2 className="mt-0 mb-6">1. General Provisions</h2>
              <p className="mb-8 leading-relaxed">
                These Pre-order Terms of Service (the &ldquo;Terms&rdquo;) govern the relationship between 
                YODDA LLC (the &ldquo;Company&rdquo;) and the user (the &ldquo;Buyer&rdquo;) when placing a pre-order for Mentorio Solo.
              </p>

              <h2 className="mt-12 mb-6">2. Company Information</h2>
              <div className="bg-gray-50 dark:bg-gray-800/50 p-4 md:p-6 rounded-lg border border-gray-200 dark:border-gray-700 not-prose">
                <div className="grid md:grid-cols-2 gap-4 md:gap-8">
                  <div className="space-y-4 md:space-y-6">
                    <div>
                      <span className="text-xs font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wide">Legal name</span>
                      <p className="text-gray-900 dark:text-white font-medium mt-1">YODDA Limited Liability Company</p>
                    </div>
                    <div>
                      <span className="text-xs font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wide">Founder</span>
                      <p className="text-gray-900 dark:text-white font-medium mt-1">SULTONBEKOV SARVARBEK ALIJON O&rsquo;G&rsquo;LI</p>
                    </div>
                  </div>
                  <div className="space-y-4 md:space-y-6">
                    <div>
                      <span className="text-xs font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wide">Phone</span>
                      <p className="text-gray-900 dark:text-white mt-1">+998 94 044 45 81</p>
                    </div>
                    <div>
                      <span className="text-xs font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wide">Email</span>
                      <p className="text-gray-900 dark:text-white mt-1">sarvarsarvar944@gmail.com</p>
                    </div>
                  </div>
                </div>
                <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
                  <span className="text-xs font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wide">Address</span>
                  <p className="text-gray-900 dark:text-white font-medium mt-1">Republic of Uzbekistan, Tashkent city</p>
                </div>
              </div>

              <h2 className="mt-12 mb-6">3. Subject Matter</h2>
              <p className="mb-8 leading-relaxed">
                The pre-order entitles the Buyer, upon product launch, to access &lsquo;Mentorio Solo&rsquo; under the Solo plan for 1 (one) month. 
                The pre-order amount of USD 19 is applied as credit toward the first month&rsquo;s payment. Continued use of the product 
                requires an active subscription to a chosen plan.
              </p>

              <h2 className="mt-12 mb-6">4. Price and Payment</h2>
              <div className="bg-gray-50 dark:bg-gray-800/50 p-3 md:p-4 rounded-lg border border-gray-200 dark:border-gray-700 not-prose mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
                  <span className="text-gray-700 dark:text-gray-300 font-semibold">Pre-order Price</span>
                </div>
                <p className="text-xl  text-gray-900 dark:text-white">$19 USD</p>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Nineteen US dollars</p>
              </div>
              <p className="mb-6 leading-relaxed">4.1. Pre-order price: USD 19 (nineteen US dollars).</p>
              <p className="mb-6 leading-relaxed">4.2. Payment is due in full at checkout via Polar as the payment processor. The Company does not store card details.</p>
              <p className="mb-8 leading-relaxed">4.3. Prices are in USD; currency conversion and/or processor fees may apply. Taxes, if applicable, may be added according to the Buyer&rsquo;s jurisdiction.</p>
              <p className="mb-8 leading-relaxed">
                4.4. The pre-order constitutes an advance payment (credit) applied to the first month of the Solo plan.
              </p>

              <h2 className="mt-12 mb-6">5. Access Delivery Timeline</h2>

              <p className="mb-8 leading-relaxed">
                5.1. Access to the product will be provided within 8 weeks from the payment date.
              </p>
              <p className="mb-8 leading-relaxed">
              5.2. If access is not provided within 8 weeks, the Buyer may request a full refund.
              </p>
              <p className="mb-8 leading-relaxed">
              5.3. If access is not provided within 16 weeks, the Company will automatically issue a full refund.
              </p>

              <p className="mb-6 leading-relaxed">5.1. Access to the product will be provided within 6 months from the payment date.</p>
              <p className="mb-6 leading-relaxed">5.2. If access is not provided within 6 months, the Buyer may request a full refund.</p>
              <p className="mb-8 leading-relaxed">5.3. If access is not provided within 12 months, the Company will issue an automatic full refund.</p>

              <h2 className="mt-12 mb-6">6. Rights and Obligations</h2>
              <h3 className="mt-8 mb-4">6.1. The Company shall:</h3>
              <ul className="mb-6 space-y-2">
                <li>a) provide access within the timeframe in Section 5;</li>
                <li>b) deliver reasonable technical support;</li>
                <li>c) notify the Buyer about readiness via the provided e-mail.</li>
              </ul>

              <h3 className="mt-8 mb-4">6.2. The Buyer shall:</h3>
              <ul className="mb-6 space-y-2">
                <li>a) pay the pre-order price;</li>
                <li>b) provide accurate contact details;</li>
                <li>c) use the product in accordance with these Terms and Company policies.</li>
              </ul>

              <h3 className="mt-8 mb-4">6.3. Fair use.</h3>
              <p className="mb-8 leading-relaxed">
                The Company may set reasonable usage limits (e.g., number of AI interactions, throughput, storage), 
                as published on the pricing/help pages. Abuse (including automated request inflation or unlawful content) 
                may lead to temporary limitations or access termination.
              </p>

              <h2 className="mt-12 mb-6">7. Refund Policy</h2>
              <h3 className="mt-8 mb-4">7.1. The Buyer may request a full refund:</h3>
              <ul className="mb-6 space-y-2">
                <li>a) within 14 days after payment (no questions asked);</li>
                <li>b) at any time before access is actually provided;</li>
                <li>c) in the cases set out in Sections 5.2–5.3;</li>
                <li>d) if development/launch is technically impossible.</li>
              </ul>
              <p className="mb-6 leading-relaxed">7.2. Refunds are processed via Polar within up to 10 business days after approval.</p>
              <p className="mb-8 leading-relaxed">7.3. If payment-processor fees are non-refundable by the processor, they may be deducted from the refund; the Company will use best efforts to return the full amount.</p>

              <h2 className="mt-12 mb-6">8. Personal Data & Communications</h2>
              <p className="mb-6 leading-relaxed">
                8.1. Personal data is processed under the Company&rsquo;s{' '}
                <Link href="/privacy" className="text-blue-600 hover:text-blue-700">Privacy Policy</Link>.
              </p>
              <p className="mb-8 leading-relaxed">8.2. The Buyer agrees to receive e-mail updates regarding pre-order status, development progress, access delivery and support matters.</p>

              <h2 className="mt-12 mb-6">9. Intellectual Property</h2>
              <p className="mb-8 leading-relaxed">
                All rights in the product, code and materials are owned by the Company and/or its licensors. 
                The Buyer receives a non-exclusive, non-transferable license to access and use the product under these Terms.
              </p>

              <h2 className="mt-12 mb-6">10. Liability</h2>
              <p className="mb-8 leading-relaxed">
                The Company&rsquo;s maximum aggregate liability related to the pre-order is limited to the amount paid by the Buyer for the pre-order. 
                The Company is not liable for indirect damages, loss of profit, connectivity failures or third-party services.
              </p>

              <h2 className="mt-12 mb-6">11. Age & Capacity</h2>
              <p className="mb-8 leading-relaxed">By ordering, the Buyer confirms they are 18+ and legally capable of making the payment.</p>

              <h2 className="mt-12 mb-6">12. Governing Law & Dispute Resolution</h2>
              <p className="mb-8 leading-relaxed">
                These Terms are governed by the laws of the Republic of Uzbekistan. Disputes shall be resolved amicably; 
                failing that, by competent courts in Tashkent, as per applicable law.
              </p>

              <h2 className="mt-12 mb-6">13. Changes to the Terms</h2>
              <p className="mb-8 leading-relaxed">
                The Company may update these Terms with at least 30 days&rsquo; notice (e-mail and/or website notice). 
                For pre-orders already placed, the version effective at the time of payment will apply unless otherwise 
                agreed (or a refund is offered).
              </p>

              <h2 className="mt-12 mb-6">14. Language</h2>
              <p className="mb-8 leading-relaxed">These Terms are published in Russian and English. In case of discrepancies, the Russian version prevails.</p>

              <h2 className="mt-12 mb-6">15. Contacts</h2>
              <p className="leading-relaxed">YODDA LLC — E-mail: sarvarsarvar944@gmail.com, Tel.: +998 94 044 45 81.</p>
            </>
          )}
          </div>
          
          {/* Footer */}
          <div className="bg-gray-50 dark:bg-gray-900 p-4 md:p-6 mt-6 md:mt-8">
            <div className="text-center">
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">
                {t.terms.footerQuestion}
              </p>
              <p className="text-gray-800 dark:text-gray-200 font-medium">
                {t.terms.footerContact} 
                <a href="mailto:sarvarsarvar944@gmail.com" className="text-blue-600 hover:text-blue-700 ml-1">
                  sarvarsarvar944@gmail.com
                </a>
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
