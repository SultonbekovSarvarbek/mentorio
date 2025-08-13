"use client";

import { useState } from "react";
import { motion } from "framer-motion";


import { 
  Sparkles, 
  Brain, 
  FileText, 
  Users, 
  ChartBar, 
  Rocket, 
  CheckCircle2,
  ArrowRight,
  Mail,
  Lightbulb,
  ChevronDown,
  Star
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { LanguageSwitcher } from "@/components/language-switcher";
import { AIChat } from "@/components/ai-chat";
import { translations, type Language } from "@/lib/i18n";

export default function Home() {
  const [lang, setLang] = useState<Language>("en");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [startup, setStartup] = useState("");
  const [phone, setPhone] = useState("");
  const [telegram, setTelegram] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [isWaitlistOpen, setIsWaitlistOpen] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const [activeTab, setActiveTab] = useState("feedback");
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);

  const [isPreorderFormOpen, setIsPreorderFormOpen] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // Mouse tracking for premium gradient effect
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const t = translations[lang];

  



  const handleCheckout = async (planIndex: number) => {
    // Solo plan (index 1) opens pre-order form, others go to waitlist
    if (planIndex === 1) {
      // Open pre-order form for Solo plan
      setIsPreorderFormOpen(true);
      return;
    }
    
    // All other plans go to waitlist
    setIsWaitlistOpen(true);
  };

  const handleWaitlistSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Use Formspree for form submission
      const response = await fetch("https://formspree.io/f/meozpzld", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({ 
          email, 
          name, 
          startup,
          language: lang,
          timestamp: new Date().toISOString()
        }),
      });

      if (response.ok) {
        setIsSuccess(true);
        setTimeout(() => {
          setIsWaitlistOpen(false);
          setIsSuccess(false);
          setEmail("");
          setName("");
          setStartup("");
        }, 2000);
      } else {
        const data = await response.json();
          
        alert(lang === 'ru' 
          ? 'Произошла ошибка при отправке. Пожалуйста, попробуйте еще раз.' 
          : 'An error occurred while submitting. Please try again.');
      }
    } catch (error) {
      
      alert(lang === 'ru' 
        ? 'Произошла ошибка при отправке. Пожалуйста, попробуйте еще раз.' 
        : 'An error occurred while submitting. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePreorder = async () => {
    try {
      setIsProcessingPayment(true);
      // Call our NestJS backend for Polar checkout
      const { apiRequest, apiConfig } = await import('@/lib/api');
      
      const data = await apiRequest<{ url: string }>(apiConfig.endpoints.checkoutPolar, {
        method: 'POST',
        body: JSON.stringify({ 
          email, 
          name,
          startup,
          phone,
          telegram,
          whatsapp,
          locale: lang 
        }),
      });
      
      if (data?.url) {
        // Remove embed parameter for new tab opening
        const checkoutUrl = data.url.replace('?embed=true', '').replace('&embed=true', '');
        
        // Open checkout in new tab
        window.open(checkoutUrl, '_blank', 'noopener,noreferrer');
        
        // Close the form dialog
        setIsPreorderFormOpen(false);
        
        // Show success message
        alert(lang === 'ru' 
          ? 'Страница оплаты открыта в новой вкладке. Завершите оплату там.' 
          : 'Payment page opened in new tab. Please complete your payment there.');
      } else {
        
        alert(lang === 'ru' ? 'Ошибка при предзаказе' : 'Error during pre-order');
      }
    } catch (error) {
      
      alert(lang === 'ru' ? 'Ошибка при предзаказе' : 'Error during pre-order');
    } finally {
      setIsProcessingPayment(false);
    }
  };

  const featureIcons = [Brain, Lightbulb, ChartBar, FileText, Rocket, Users];

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Premium animated background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20 dark:from-gray-950 dark:via-blue-950/20 dark:to-indigo-950/10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-100/20 via-transparent to-transparent dark:from-blue-900/10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-indigo-100/20 via-transparent to-transparent dark:from-indigo-900/10" />
        
        {/* Animated gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-400/20 to-cyan-400/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-3xl animate-pulse animation-delay-2000" />
        
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 opacity-50 dark:opacity-20" 
             style={{
               backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
             }} />
      </div>
      {/* Language Switcher */}
      <div className="fixed top-4 right-4 z-50">
        <LanguageSwitcher currentLang={lang} onLanguageChange={setLang} />
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 py-24 sm:px-6 lg:px-8" onMouseMove={handleMouseMove}>
        {/* Dynamic gradient that follows mouse */}
        <div 
          className="absolute inset-0 opacity-20 transition-all duration-300"
          style={{
            background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(59, 130, 246, 0.15), transparent 50%)`
          }}
        />
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto max-w-7xl text-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Badge className="mb-6 bg-gradient-to-r from-blue-600/10 to-indigo-600/10 backdrop-blur-sm border border-blue-200/50 dark:border-blue-800/50 text-blue-700 dark:text-blue-300 px-4 py-1.5">
              <Sparkles className="mr-2 h-4 w-4 animate-pulse" />
              {t.hero.badge}
            </Badge>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-4 text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight"
          >
            <span className="bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 dark:from-white dark:via-blue-200 dark:to-white bg-clip-text text-transparent animate-gradient bg-300">
              {t.hero.brand}
            </span>
          </motion.h1>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-8 text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-gray-800 dark:text-gray-100"
          >
            {t.hero.title}
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mx-auto mb-12 max-w-3xl text-lg md:text-xl text-gray-600 dark:text-gray-300 leading-relaxed"
          >
            {t.hero.description}
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Button 
              size="lg" 
              className="group relative bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-6 text-lg font-medium shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5" 
              onClick={() => {
                const chatSection = document.getElementById('chat-section');
                chatSection?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <span className="relative z-10">{t.hero.cta1}</span>
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg blur-lg opacity-50 group-hover:opacity-70 transition-opacity" />
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* Difference from GPT Section */}
      <section className="relative px-4 py-20 sm:px-6 lg:px-8">
        {/* Premium background pattern */}
        <div className="absolute inset-0 bg-gradient-to-b from-blue-50/50 via-transparent to-transparent dark:from-blue-950/20 dark:via-transparent" />
        
        <div className="mx-auto max-w-7xl relative">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="mb-4 text-4xl md:text-5xl font-bold">
              <span className="bg-gradient-to-r from-gray-900 to-blue-800 dark:from-white dark:to-blue-200 bg-clip-text text-transparent">
                {t.difference.title}
              </span>
            </h2>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              {t.difference.subtitle}
            </p>
          </motion.div>
          
          <div className="grid gap-6 md:grid-cols-2">
            {t.difference.items.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative overflow-visible z-10 hover:z-20"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 to-indigo-600/5 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative flex gap-4 p-6 bg-gradient-to-br from-white to-blue-50/20 dark:from-gray-800 dark:to-blue-950/10 backdrop-blur-sm rounded-2xl border border-blue-500/25 dark:border-blue-400/25 hover:border-blue-500/45 dark:hover:border-blue-400/45 transition-all duration-500 hover-lift shadow-premium hover:shadow-premium-lg ring-1 ring-blue-500/10 dark:ring-blue-400/10 hover:ring-blue-500/20 dark:hover:ring-blue-400/20">
                  <div className="flex-shrink-0">
                    <div className="p-2 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl">
                      <CheckCircle2 className="h-6 w-6 text-white" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2 text-gray-900 dark:text-white">{item.title}</h3>
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="mb-4 text-4xl md:text-5xl font-bold">
              <span className="bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 dark:from-white dark:via-blue-200 dark:to-white bg-clip-text text-transparent">
                {t.features.title}
              </span>
            </h2>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              {t.features.subtitle}
            </p>
          </motion.div>
          
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {t.features.items.map((feature, index) => {
              const Icon = featureIcons[index];
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="group h-full relative overflow-hidden border-gray-200/50 dark:border-gray-700/50 hover:border-blue-300/50 dark:hover:border-blue-600/50 transition-all duration-500 hover-lift bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
                    {/* Gradient overlay on hover */}
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-600/0 via-indigo-600/0 to-purple-600/0 group-hover:from-blue-600/5 group-hover:via-indigo-600/5 group-hover:to-purple-600/5 transition-all duration-500" />
                    
                    <CardHeader className="relative">
                      <span className="w-[fit-content] mb-4 inline-flex p-3 bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-2xl">
                        <Icon className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                      </span>
                      <CardTitle className="text-xl font-semibold text-gray-900 dark:text-white">{feature.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="relative">
                      <CardDescription className="text-gray-600 dark:text-gray-300 leading-relaxed">
                        {feature.desc}
                      </CardDescription>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Examples Section */}
      <section className="relative px-4 py-20 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-50/50 to-transparent dark:from-gray-900/50 dark:to-transparent" />
        
        <div className="mx-auto max-w-7xl relative">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="mb-4 text-4xl md:text-5xl font-bold">
              <span className="bg-gradient-to-r from-gray-900 via-green-800 to-gray-900 dark:from-white dark:via-green-200 dark:to-white bg-clip-text text-transparent">
                {t.examples.title}
              </span>
            </h2>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              {t.examples.subtitle}
            </p>
          </motion.div>
          
          <div className="flex justify-center flex-wrap mb-12 gap-3">
            {t.examples.tabs.map((tab, index) => (
              <motion.div
                key={tab.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Button
                  variant={activeTab === tab.id ? "default" : "outline"}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-2.5 font-medium transition-all duration-300 ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white shadow-lg transform scale-105'
                      : 'hover:bg-gray-50 dark:hover:bg-gray-800 border-gray-300 dark:border-gray-600'
                  }`}
                >
                  {tab.label}
                </Button>
              </motion.div>
            ))}
          </div>

          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto"
          >
            {activeTab === "feedback" && (
              <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-gray-200/50 dark:border-gray-700/50 shadow-premium hover:shadow-premium-lg transition-all duration-500">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-green-800 dark:from-white dark:to-green-200 bg-clip-text text-transparent">
                    {t.examples.feedback.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                    className="p-5 bg-gradient-to-br from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-850 rounded-xl border border-gray-200/50 dark:border-gray-700/50"
                  >
                    <div className="font-semibold mb-2 text-gray-700 dark:text-gray-300 flex items-center">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-500 text-white flex items-center justify-center text-sm font-bold mr-3">
                        U
                      </div>
                      You:
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 pl-11">{t.examples.feedback.user}</p>
                  </motion.div>
                  <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="p-5 bg-gradient-to-br from-green-50 to-emerald-50/50 dark:from-green-900/20 dark:to-emerald-900/10 rounded-xl border border-green-200/50 dark:border-green-800/50"
                  >
                    <div className="font-semibold mb-2 text-green-800 dark:text-green-300 flex items-center">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 text-white flex items-center justify-center text-sm font-bold mr-3">
                        AI
                      </div>
                      Mentorio:
                    </div>
                    <p className="text-gray-700 dark:text-gray-300 whitespace-pre-line pl-11 leading-relaxed">
                      {t.examples.feedback.ai}
                    </p>
                  </motion.div>
                </CardContent>
              </Card>
            )}
            
            {activeTab === "task" && (
              <Card>
                <CardHeader>
                  <CardTitle>{t.examples.task.title}</CardTitle>
                  <Badge variant="outline">{t.examples.task.level}</Badge>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">{t.examples.task.task}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                      {t.examples.task.description}
                    </p>
                    <ul className="space-y-2">
                      {t.examples.task.steps.map((step, i) => (
                        <li key={i} className="flex items-center">
                          <span className="font-medium mr-2">{i + 1}.</span>
                          <span className="text-sm">{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            )}
            
            {activeTab === "analysis" && (
              <Card>
                <CardHeader>
                  <CardTitle>{t.examples.analysis.title}</CardTitle>
                  <Badge className="bg-yellow-100 text-yellow-800">
                    {t.examples.analysis.score}
                  </Badge>
                </CardHeader>
                <CardContent>
                  <p className="text-sm whitespace-pre-line">
                    {t.examples.analysis.feedback}
                  </p>
                </CardContent>
              </Card>
            )}
          </motion.div>
        </div>
      </section>

      {/* AI Chat Section */}
      <section id="chat-section" className="relative px-4 py-20 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 via-white/30 to-purple-50/30 dark:from-gray-900/30 dark:via-gray-800/30 dark:to-gray-900/30" />
        <div className="relative max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-200 bg-clip-text text-transparent mb-4">
              {t.chat.title}
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              {t.chat.subtitle}
            </p>
            <div className="mt-4 flex justify-center">
              <Badge variant="outline" className="bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-800">
                {t.chat.limitWarning}
              </Badge>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="max-w-5xl mx-auto"
          >
            <AIChat lang={lang} />
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="relative px-4 py-20 sm:px-6 lg:px-8 overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-purple-400/10 rounded-full blur-3xl" />
        
        <div className="mx-auto max-w-7xl relative">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="mb-4 text-4xl md:text-5xl font-bold">
              <span className="bg-gradient-to-r from-gray-900 to-purple-800 dark:from-white dark:to-purple-200 bg-clip-text text-transparent">
                {t.testimonials.title}
              </span>
            </h2>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              {t.testimonials.subtitle}
            </p>
          </motion.div>
          
          <div className="grid gap-8 md:grid-cols-3">
            {t.testimonials.items.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="group h-full relative overflow-hidden bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-gray-200/50 dark:border-gray-700/50 hover:border-purple-300/50 dark:hover:border-purple-600/50 transition-all duration-500 hover-lift">
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-600/0 to-pink-600/0 group-hover:from-purple-600/5 group-hover:to-pink-600/5 transition-all duration-500" />
                  
                  <CardContent className="pt-6 relative">
                    <div className="flex mb-4 gap-1">
                      {[...Array(5)].map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, scale: 0 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{ delay: i * 0.05 }}
                          viewport={{ once: true }}
                        >
                          <Star className="h-5 w-5 fill-yellow-400 text-yellow-400 drop-shadow-sm" />
                        </motion.div>
                      ))}
                    </div>
                    
                    <p className="text-gray-700 dark:text-gray-300 mb-6 italic leading-relaxed">
                      &ldquo;{testimonial.text}&rdquo;
                    </p>
                    
                    <div className="flex items-center gap-3 pt-4 border-t border-gray-100 dark:border-gray-700/50">
                      <div className="relative">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 text-white flex items-center justify-center font-semibold">
                          {testimonial.avatar}
                        </div>
                        <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white dark:border-gray-800" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 dark:text-white">{testimonial.name}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{testimonial.role}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="relative px-4 py-20 sm:px-6 lg:px-8 overflow-hidden">
        {/* Premium gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-indigo-50/30 to-purple-50/50 dark:from-blue-950/20 dark:via-indigo-950/10 dark:to-purple-950/20" />
        
        <div className="mx-auto max-w-7xl relative">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="mb-4 text-4xl md:text-5xl font-bold">
              <span className="bg-gradient-to-r from-gray-900 via-indigo-800 to-gray-900 dark:from-white dark:via-indigo-200 dark:to-white bg-clip-text text-transparent">
                {t.pricing.title}
              </span>
            </h2>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-5">
              {t.pricing.subtitle}
            </p>
            

          </motion.div>
          
          <div className="grid gap-8 lg:grid-cols-4">
            {t.pricing.plans.map((plan, index) => {
              const isPopular = index === 1;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex"
                >
                  <Card className={`group flex flex-col w-full relative overflow-hidden transition-all duration-500 hover-lift ${
                    isPopular 
                      ? 'border-2 border-blue-500/50 dark:border-blue-400/50 shadow-premium bg-gradient-to-b from-white to-blue-50/30 dark:from-gray-800 dark:to-blue-950/20' 
                      : 'border border-gray-200/50 dark:border-gray-700/50 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm hover:border-gray-300 dark:hover:border-gray-600'
                  }`}>
                    {/* Premium gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-blue-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    {isPopular && (
                      <div className="relative bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-center py-2 text-sm font-medium">
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 animate-pulse opacity-50" />
                        <span className="relative">{t.pricing.popular}</span>
                      </div>
                    )}
                    
                    <CardHeader className="relative">
                      <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white">
                        {plan.name}
                      </CardTitle>
                      <div className="mt-4 mb-2">
                        <span className="text-5xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-200 bg-clip-text text-transparent">
                          {plan.price}
                        </span>
                        {plan.price !== "$0" && (
                          <span className="text-lg font-normal text-gray-600 dark:text-gray-400 ml-2">
                            {lang === "ru" ? "/мес" : "/mo"}
                          </span>
                        )}
                      </div>

                      <CardDescription className="text-gray-600 dark:text-gray-300 mt-3">
                        {plan.desc}
                      </CardDescription>
                    </CardHeader>
                    
                    <CardContent className="flex-1 relative">
                      <ul className="space-y-3">
                        {plan.features.map((feature, i) => (
                          <motion.li 
                            key={i} 
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.05 }}
                            viewport={{ once: true }}
                            className="flex items-start group/item"
                          >
                            <div className="mr-3 mt-0.5 p-1 bg-green-100 dark:bg-green-900/20 rounded-full group-hover/item:scale-110 transition-transform">
                              <CheckCircle2 className="h-4 w-4 text-green-600 dark:text-green-400" />
                            </div>
                            <span className="text-gray-700 dark:text-gray-300 group-hover/item:text-gray-900 dark:group-hover/item:text-white transition-colors">
                              {feature}
                            </span>
                          </motion.li>
                        ))}
                      </ul>
                    </CardContent>
                    
                    <div className="p-6 pt-0 relative">
                      <Button 
                        className={`w-full font-medium py-6 text-base transition-all duration-300 ${
                          isPopular 
                            ? 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg hover:shadow-xl transform hover:-translate-y-0.5' 
                            : index === 1
                              ? 'bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white shadow-md hover:shadow-lg transform hover:-translate-y-0.5'
                              : 'border-2 border-gray-300 dark:border-gray-600 hover:border-blue-500 dark:hover:border-blue-400 dark:hover:bg-blue-900/20'
                        }`}
                        onClick={() => handleCheckout(index)}
                        disabled={isProcessingPayment}
                        {...(index === 1 && { 'data-preorder-trigger': true })}
                      >
                        {isProcessingPayment 
                          ? <div className="flex items-center justify-center"><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /></div>
                          : index === 1 
                            ? <span className="flex items-center justify-center">
                                {lang === 'ru' ? 'Предзаказ $19' : 'Pre-order $19'}
                                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                              </span>
                            : <span className="flex items-center justify-center">
                                {t.pricing.ctaWaitlist}
                                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                              </span>}
                      </Button>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="relative px-4 py-20 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-gradient-to-br from-orange-400/10 to-pink-400/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-gradient-to-br from-blue-400/10 to-indigo-400/10 rounded-full blur-3xl" />
        
        <div className="mx-auto max-w-4xl relative">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold">
              <span className="bg-gradient-to-r from-gray-900 via-orange-800 to-gray-900 dark:from-white dark:via-orange-200 dark:to-white bg-clip-text text-transparent">
                {t.faq.title}
              </span>
            </h2>
          </motion.div>
          
          <div className="space-y-4">
            {t.faq.items.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
              >
                <Card 
                  className="group cursor-pointer bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-gray-200/50 dark:border-gray-700/50 hover:border-orange-300/50 dark:hover:border-orange-600/50 transition-all duration-300 hover-lift overflow-hidden"
                  onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                >
                  <CardHeader className="pb-4">
                    <div className="flex justify-between items-center">
                      <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-orange-700 dark:group-hover:text-orange-300 transition-colors duration-300">
                        {item.question}
                      </h3>
                      <div className={`p-2 rounded-full transition-all duration-300 ${
                        expandedFaq === index 
                          ? 'bg-orange-100 dark:bg-orange-900/20 rotate-180' 
                          : 'bg-gray-100 dark:bg-gray-700/50 group-hover:bg-orange-50 dark:group-hover:bg-orange-900/10'
                      }`}>
                        <ChevronDown className={`h-5 w-5 transition-colors duration-300 ${
                          expandedFaq === index
                            ? 'text-orange-600 dark:text-orange-400'
                            : 'text-gray-500 dark:text-gray-400 group-hover:text-orange-500'
                        }`} />
                      </div>
                    </div>
                  </CardHeader>
                  <motion.div
                    initial={false}
                    animate={{
                      height: expandedFaq === index ? 'auto' : 0,
                      opacity: expandedFaq === index ? 1 : 0
                    }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <CardContent className="pt-0 pb-6">
                      <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                        {item.answer}
                      </p>
                    </CardContent>
                  </motion.div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="px-4 py-16 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 dark:text-white">
              {t.howItWorks.title}
            </h2>
            <p className="mb-12 text-gray-600 dark:text-gray-300">
              {t.howItWorks.subtitle}
            </p>
          </div>
          
          <div className="grid items-start gap-8 md:grid-cols-3">
            {t.howItWorks.steps.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="flex items-center relative">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-white font-bold flex-shrink-0 z-10">
                    {index + 1}
                  </div>
                  <div className="ml-4 z-10 bg-gray-50 dark:bg-gray-900">
                    <h3 className="mb-2 text-lg font-semibold">{item.title}</h3>
                    <p className="text-gray-600 dark:text-gray-300">{item.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Waitlist Section */}
      <section className="relative px-4 py-20 sm:px-6 lg:px-8 overflow-hidden">
        {/* Premium gradient background */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">
          <div className="absolute inset-0" 
               style={{
                 backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23fff' fill-opacity='0.03'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/svg%3E")`
               }} />
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center relative"
        >
          <div className="inline-flex items-center justify-center p-2 bg-white/10 backdrop-blur-sm rounded-full mb-6">
            <Sparkles className="w-6 h-6 text-white animate-pulse" />
          </div>
          
          <h2 className="mb-6 text-4xl md:text-5xl font-bold text-white">
            {t.waitlist.title}
          </h2>
          <p className="mb-10 text-xl text-blue-100/90 max-w-2xl mx-auto leading-relaxed">
            {t.waitlist.subtitle}
          </p>
          
          <Button 
            size="lg" 
            className="group bg-white text-blue-600 hover:bg-gray-50 px-8 py-6 text-lg font-medium shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:-translate-y-1"
            onClick={() => setIsWaitlistOpen(true)}
          >
            <Mail className="mr-3 h-5 w-5" />
            {t.waitlist.submit}
            <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          
          {/* Decorative elements */}
          <div className="absolute -top-10 -left-10 w-20 h-20 bg-white/10 rounded-full blur-xl" />
          <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-xl" />
        </motion.div>
      </section>

      {/* Why it Works Section */}
      <section className="px-4 py-16 sm:px-6 lg:px-8 relative z-0">
        <div className="mx-auto max-w-7xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="mb-4 text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-200 bg-clip-text text-transparent">
              {t.whyItWorks.title}
            </h2>
          </motion.div>
          
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {t.whyItWorks.reasons.map((reason, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="group relative overflow-visible z-10 hover:z-20"
              >
                {/* Premium background gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-indigo-500/5 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
                
                {/* Main card */}
                <div className="relative p-6 bg-gradient-to-br from-white to-blue-50/30 dark:from-gray-800 dark:to-blue-950/20 backdrop-blur-sm rounded-xl border border-blue-500/30 dark:border-blue-400/30 hover:border-blue-500/50 dark:hover:border-blue-400/50 transition-all duration-500 hover-lift shadow-premium hover:shadow-premium-lg z-10 ring-1 ring-blue-500/15 dark:ring-blue-400/15 hover:ring-blue-500/25 dark:hover:ring-blue-400/25">
                  {/* Sparkle effect on hover */}
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <Sparkles className="h-4 w-4 text-blue-500/60 animate-pulse" />
                  </div>
                  
                  {/* Icon with gradient background */}
                  <div className="mb-4 inline-flex p-2 rounded-lg bg-gradient-to-br from-blue-500/10 to-indigo-500/10 ring-1 ring-blue-500/20">
                    <CheckCircle2 className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  
                  {/* Content */}
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed font-medium">
                    {reason}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        
        {/* Background decoration */}
        <div className="absolute top-1/2 left-1/4 w-32 h-32 bg-blue-500/5 rounded-full blur-3xl -z-20" />
        <div className="absolute bottom-1/4 right-1/4 w-24 h-24 bg-indigo-500/5 rounded-full blur-2xl -z-20" />
      </section>

      {/* Footer */}
      <footer className="relative bg-gradient-to-b from-gray-900 to-black px-4 py-16 text-white sm:px-6 lg:px-8 overflow-hidden">
        {/* Premium footer background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 opacity-20" 
               style={{
                 backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
               }} />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-full blur-3xl" />
        </div>
        
        <div className="mx-auto max-w-7xl relative">
          <div className="flex flex-col items-center justify-between md:flex-row">
            <div className="mb-8 md:mb-0 text-center md:text-left">
              <h3 className="text-3xl font-bold mb-2 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
                Mentorio
              </h3>
              <p className="text-gray-400 mb-4">{t.footer.tagline}</p>
              <p className="text-gray-400 text-sm">
                <a href="mailto:sarvarbeksultonbekov@gmail.com" className="hover:text-blue-400 transition-colors duration-300">
                  sarvarbeksultonbekov@gmail.com
                </a>
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-6">
              <a href="#" className="text-gray-300 hover:text-white transition-colors duration-300 relative group">
                {t.footer.about}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 group-hover:w-full transition-all duration-300" />
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors duration-300 relative group">
                {t.footer.blog}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 group-hover:w-full transition-all duration-300" />
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors duration-300 relative group">
                {t.footer.contacts}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 group-hover:w-full transition-all duration-300" />
              </a>
              <a href="/terms" className="text-gray-300 hover:text-white transition-colors duration-300 relative group">
                {lang === 'ru' ? 'Условия' : 'Terms'}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 group-hover:w-full transition-all duration-300" />
              </a>
              <a href="/privacy" className="text-gray-300 hover:text-white transition-colors duration-300 relative group">
                {t.footer.privacy}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 group-hover:w-full transition-all duration-300" />
              </a>
            </div>
          </div>
          <div className="mt-12 border-t border-gray-800/50 pt-8 text-center">
            <p className="text-gray-400 mb-2">{t.footer.rights}</p>
            <p className="text-gray-500 text-sm">
              {t.footer.email}
            </p>
          </div>
        </div>
      </footer>

      {/* Waitlist Modal */}
      <Dialog open={isWaitlistOpen} onOpenChange={setIsWaitlistOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t.waitlist.title}</DialogTitle>
            <DialogDescription>{t.waitlist.subtitle}</DialogDescription>
          </DialogHeader>
          {isSuccess ? (
            <div className="text-center py-8">
              <CheckCircle2 className="h-12 w-12 text-green-500 mx-auto mb-4" />
              <p className="text-lg font-semibold">
                {t.modal.waitlistSuccess}
              </p>
            </div>
          ) : (
            <form onSubmit={handleWaitlistSubmit} className="space-y-4">
              <div>
                <Label  className="mb-2 block" htmlFor="modal-name">{t.waitlist.name}</Label>
                <Input
                  id="modal-name"
                  type="text"
                  placeholder={t.waitlist.namePlaceholder}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div>
                <Label className="mb-2 block" htmlFor="modal-email">{t.waitlist.email} *</Label>
                <Input
                  id="modal-email"
                  type="email"
                  placeholder={t.waitlist.emailPlaceholder}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div>
                <Label className="mb-2 block" htmlFor="modal-startup">{t.waitlist.startup}</Label>
                <Input
                  id="modal-startup"
                  type="text"
                  placeholder={t.waitlist.startupPlaceholder}
                  value={startup}
                  onChange={(e) => setStartup(e.target.value)}
                />
              </div>
              <div className="grid grid-cols-1 gap-3">
                <Button type="submit" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? "..." : t.waitlist.submit}
                </Button>
              </div>
            </form>
          )}
        </DialogContent>
      </Dialog>



      {/* Pre-order Form Modal */}
      <Dialog open={isPreorderFormOpen} onOpenChange={setIsPreorderFormOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>
              {t.preorder.title}
            </DialogTitle>
            <DialogDescription>
              {t.preorder.subtitle}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={(e) => { e.preventDefault(); handlePreorder(); }} className="space-y-4">
            {/* Email */}
            <div>
              <Label className="mb-2 block" htmlFor="preorder-email">
                {t.preorder.email} *
              </Label>
              <Input
                id="preorder-email"
                type="email"
                placeholder={t.preorder.emailPlaceholder}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            {/* Full Name */}
            <div>
              <Label className="mb-2 block" htmlFor="preorder-name">
                {t.preorder.name} *
              </Label>
              <Input
                id="preorder-name"
                type="text"
                placeholder={t.preorder.namePlaceholder}
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            {/* Startup Name */}
            <div>
              <Label className="mb-2 block" htmlFor="preorder-startup">
                {t.preorder.startup}
              </Label>
              <Input
                id="preorder-startup"
                type="text"
                placeholder={t.preorder.startupPlaceholder}
                value={startup}
                onChange={(e) => setStartup(e.target.value)}
              />
            </div>

            {/* Phone Number */}
            <div>
              <Label className="mb-2 block" htmlFor="preorder-phone">
                {t.preorder.phone}
              </Label>
              <Input
                id="preorder-phone"
                type="tel"
                placeholder={t.preorder.phonePlaceholder}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>

            {/* Contact Methods Row */}
            <div className="grid grid-cols-2 gap-3">
              {/* Telegram */}
              <div>
                <Label className="mb-2 block" htmlFor="preorder-telegram">
                  {t.preorder.telegram}
                </Label>
                <Input
                  id="preorder-telegram"
                  type="text"
                  placeholder={t.preorder.telegramPlaceholder}
                  value={telegram}
                  onChange={(e) => setTelegram(e.target.value)}
                />
              </div>

              {/* WhatsApp */}
              <div>
                <Label className="mb-2 block" htmlFor="preorder-whatsapp">
                  {t.preorder.whatsapp}
                </Label>
                <Input
                  id="preorder-whatsapp"
                  type="tel"
                  placeholder={t.preorder.whatsappPlaceholder}
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                />
              </div>
            </div>

            {/* Terms Acceptance */}
            <div className="flex items-start space-x-2">
              <input
                type="checkbox"
                id="accept-terms"
                checked={acceptedTerms}
                onChange={(e) => setAcceptedTerms(e.target.checked)}
                className="mt-1"
                required
              />
              <Label htmlFor="accept-terms" className="text-sm leading-relaxed">
                {t.preorder.termsAccept}{' '}
                <a href="/terms" target="_blank" className="text-blue-600 hover:underline">
                  {t.preorder.termsText}
                </a>{' '}
                {t.preorder.and}{' '}
                <a href="/privacy" target="_blank" className="text-blue-600 hover:underline">
                  {t.preorder.privacyText}
                </a>
              </Label>
            </div>

            {/* Submit Button */}
            <div className="grid grid-cols-1 gap-3">
              <Button 
                type="submit" 
                className="w-full" 
                disabled={isProcessingPayment || !acceptedTerms}
              >
                {isProcessingPayment 
                  ? t.preorder.processing 
                  : `${t.preorder.continuePayment} $19`}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
