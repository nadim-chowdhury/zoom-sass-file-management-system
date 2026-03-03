"use client";

import Link from "next/link";
import { 
  ArrowRight, 
  Cloud, 
  Shield, 
  Zap, 
  Lock, 
  CheckCircle2, 
  FolderTree, 
  UploadCloud, 
  Layers,
  ChevronRight,
  Menu,
  X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle,
  CardFooter
} from "@/components/ui/card";
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";

export default function LandingPage() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-background selection:bg-primary/10">
      {/* Navigation */}
      <header 
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled 
            ? "bg-background/80 backdrop-blur-md border-b py-3" 
            : "bg-transparent py-5"
        }`}
      >
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
          <Link className="flex items-center gap-2 group" href="/">
            <div className="bg-primary p-1.5 rounded-lg group-hover:rotate-12 transition-transform">
              <Cloud className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="font-bold text-xl tracking-tight">SaaS Drive</span>
          </Link>
          
          <nav className="hidden md:flex gap-8 items-center">
            <Link className="text-sm font-medium hover:text-primary transition-colors" href="#features">Features</Link>
            <Link className="text-sm font-medium hover:text-primary transition-colors" href="#pricing">Pricing</Link>
            <Link className="text-sm font-medium hover:text-primary transition-colors" href="#faq">FAQ</Link>
          </nav>

          <div className="flex items-center gap-4">
            <Link className="hidden sm:block text-sm font-medium hover:text-primary transition-colors" href="/login">
              Login
            </Link>
            <Link href="/register">
              <Button size="sm" className="rounded-full px-6 shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all">
                Get Started
              </Button>
            </Link>
            <button 
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-background border-b p-4 space-y-4 animate-in slide-in-from-top-4 duration-200">
            <Link className="block text-lg font-medium" href="#features" onClick={() => setMobileMenuOpen(false)}>Features</Link>
            <Link className="block text-lg font-medium" href="#pricing" onClick={() => setMobileMenuOpen(false)}>Pricing</Link>
            <Link className="block text-lg font-medium" href="#faq" onClick={() => setMobileMenuOpen(false)}>FAQ</Link>
            <hr />
            <Link className="block text-lg font-medium text-primary" href="/login">Login</Link>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative w-full pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
          {/* Animated Background Elements */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-30">
            <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400 rounded-full blur-[120px] animate-pulse"></div>
            <div className="absolute bottom-10 right-10 w-96 h-96 bg-indigo-400 rounded-full blur-[120px] animate-pulse delay-700"></div>
          </div>

          <div className="container px-4 md:px-6 mx-auto">
            <div className="flex flex-col items-center space-y-8 text-center max-w-4xl mx-auto">
              <Badge variant="secondary" className="px-4 py-1 rounded-full animate-fade-in border-primary/20">
                🚀 Managing 1M+ files daily
              </Badge>
              <div className="space-y-4">
                <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
                  Unified File Storage for <br className="hidden md:block" />
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">Scaling Teams</span>
                </h1>
                <p className="mx-auto max-w-[800px] text-muted-foreground md:text-xl lg:text-2xl leading-relaxed">
                  The ultimate SaaS file management system. Enforce tiered limits, organize with deep nesting, and secure your assets with enterprise-grade encryption.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link href="/register">
                  <Button size="lg" className="h-14 px-10 rounded-full text-lg shadow-xl shadow-primary/25">
                    Start Storing Free <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Button size="lg" variant="outline" className="h-14 px-10 rounded-full text-lg">
                  View Demo
                </Button>
              </div>

              {/* Dashboard Preview Mockup */}
              <div className="relative mt-16 w-full max-w-5xl mx-auto group">
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative bg-card border rounded-2xl shadow-2xl overflow-hidden aspect-[16/9] flex items-center justify-center">
                  <div className="w-full h-full bg-muted/50 p-4 md:p-8 flex gap-6">
                    <div className="w-48 hidden lg:block space-y-4">
                       <div className="h-8 w-32 bg-primary/10 rounded"></div>
                       <div className="space-y-2 pt-4">
                          {[1,2,3,4].map(i => <div key={i} className="h-4 w-full bg-muted rounded"></div>)}
                       </div>
                    </div>
                    <div className="flex-1 space-y-6">
                       <div className="flex justify-between">
                          <div className="h-8 w-48 bg-muted rounded"></div>
                          <div className="h-8 w-24 bg-primary/20 rounded"></div>
                       </div>
                       <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                          {[1,2,3,4,5,6].map(i => (
                            <div key={i} className="aspect-square bg-card border rounded-xl p-4 flex flex-col justify-end gap-2 shadow-sm">
                               <div className="h-10 w-10 rounded bg-blue-100"></div>
                               <div className="h-2 w-3/4 bg-muted rounded"></div>
                               <div className="h-2 w-1/2 bg-muted/50 rounded"></div>
                            </div>
                          ))}
                       </div>
                    </div>
                  </div>
                  {/* Decorative Cursor */}
                  <div className="absolute top-1/2 left-2/3 animate-bounce">
                     <ArrowRight className="h-6 w-6 text-primary rotate-[135deg] fill-primary" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="w-full py-24 bg-secondary/30 relative">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="flex flex-col items-center text-center mb-16 space-y-4">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">Engineered for Control</h2>
              <p className="max-w-[700px] text-muted-foreground md:text-lg">
                We've built the most comprehensive set of tools to manage your organizational data at any scale.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: <Layers className="h-10 w-10" />,
                  title: "Tiered Package System",
                  desc: "Assign users to Free, Silver, Gold, or Diamond tiers with unique limits for storage, file types, and nesting."
                },
                {
                  icon: <FolderTree className="h-10 w-10" />,
                  title: "Deep Folder Hierarchies",
                  desc: "Organize your data with nested folders. Control exactly how many levels deep users can go based on their plan."
                },
                {
                  icon: <Shield className="h-10 w-10" />,
                  title: "Advanced Security",
                  desc: "Enterprise-level encryption for all files. Role-based access control and strict ownership validation."
                },
                {
                  icon: <UploadCloud className="h-10 w-10" />,
                  title: "Optimized Uploads",
                  desc: "Seamless integration with Cloudinary and S3 for lightning-fast file delivery and transformations."
                },
                {
                  icon: <Zap className="h-10 w-10" />,
                  title: "Admin Dashboard",
                  desc: "Complete visibility into platform usage. Manage packages, monitor user storage, and enforce global policies."
                },
                {
                  icon: <Lock className="h-10 w-10" />,
                  title: "Data Integrity",
                  desc: "Atomic transactions ensure your file structure remains consistent even during heavy concurrent operations."
                }
              ].map((feature, idx) => (
                <div key={idx} className="group p-8 rounded-2xl bg-card border hover:border-primary/50 hover:shadow-xl transition-all duration-300">
                  <div className="mb-4 text-primary group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="w-full py-24">
          <div className="container px-4 md:px-6 mx-auto">
             <div className="flex flex-col items-center text-center mb-16 space-y-4">
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">Plans for every stage</h2>
                <p className="max-w-[700px] text-muted-foreground md:text-lg">
                  Start free and scale as your data grows. Flexible tiers designed for individuals and enterprises.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                  { name: "Free", price: "0", features: ["5 Folders", "2 Levels deep", "5MB File limit", "20 Total files"], highlight: false },
                  { name: "Silver", price: "19", features: ["20 Folders", "3 Levels deep", "25MB File limit", "100 Total files"], highlight: false },
                  { name: "Gold", price: "49", features: ["50 Folders", "5 Levels deep", "100MB File limit", "500 Total files"], highlight: true },
                  { name: "Diamond", price: "99", features: ["200 Folders", "10 Levels deep", "500MB File limit", "5000 Total files"], highlight: false },
                ].map((tier, idx) => (
                  <Card key={idx} className={`flex flex-col relative ${tier.highlight ? "border-primary shadow-2xl scale-105 z-10" : "border"}`}>
                    {tier.highlight && (
                      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-xs font-bold">
                        MOST POPULAR
                      </div>
                    )}
                    <CardHeader>
                      <CardTitle className="text-2xl">{tier.name}</CardTitle>
                      <CardDescription>Perfect for small projects</CardDescription>
                      <div className="flex items-baseline gap-1 pt-4">
                        <span className="text-4xl font-bold">${tier.price}</span>
                        <span className="text-muted-foreground">/mo</span>
                      </div>
                    </CardHeader>
                    <CardContent className="flex-1">
                      <ul className="space-y-3">
                        {tier.features.map((f, i) => (
                          <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                            <CheckCircle2 className="h-4 w-4 text-primary" /> {f}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                    <CardFooter>
                      <Button className="w-full rounded-full" variant={tier.highlight ? "default" : "outline"}>
                        Choose {tier.name}
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="w-full py-24 bg-secondary/30">
          <div className="container px-4 md:px-6 mx-auto max-w-3xl">
             <div className="flex flex-col items-center text-center mb-16 space-y-4">
                <h2 className="text-3xl font-bold tracking-tight">Frequently Asked Questions</h2>
              </div>
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger>How secure are my files?</AccordionTrigger>
                  <AccordionContent>
                    All files are encrypted at rest and in transit using industry-standard AES-256 encryption. We also implement strict access controls ensuring only you can access your data.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                  <AccordionTrigger>Can I upgrade my plan later?</AccordionTrigger>
                  <AccordionContent>
                    Yes, you can upgrade or downgrade your plan at any time through your dashboard. Limits are adjusted instantly upon payment verification.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3">
                  <AccordionTrigger>What happens if I exceed my file limit?</AccordionTrigger>
                  <AccordionContent>
                    You will receive a notification when you're close to your limit. Once reached, you'll need to upgrade to a higher tier or delete old files to free up space.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
          </div>
        </section>

        {/* CTA Section */}
        <section className="w-full py-24">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="bg-primary rounded-3xl p-8 md:p-16 flex flex-col items-center text-center space-y-8 shadow-2xl">
              <h2 className="text-3xl md:text-5xl font-bold text-primary-foreground max-w-2xl">
                Ready to take control of your cloud storage?
              </h2>
              <p className="text-primary-foreground/80 md:text-xl max-w-xl">
                Join thousands of users who trust SaaS Drive for their critical data management.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                 <Link href="/register">
                    <Button size="lg" variant="secondary" className="h-14 px-10 rounded-full text-lg shadow-lg">
                      Get Started for Free
                    </Button>
                 </Link>
                 <Button size="lg" variant="outline" className="h-14 px-10 rounded-full text-lg border-primary-foreground text-primary-foreground bg-primary hover:bg-primary-foreground hover:text-primary transition-colors">
                    Contact Sales
                 </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full py-12 border-t bg-card">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
            <div className="col-span-2 lg:col-span-2 space-y-4">
              <Link className="flex items-center gap-2" href="/">
                <Cloud className="h-6 w-6 text-primary" />
                <span className="font-bold text-xl tracking-tight">SaaS Drive</span>
              </Link>
              <p className="text-muted-foreground text-sm max-w-xs">
                Next-generation file management for modern businesses and teams. Simple, secure, and infinitely scalable.
              </p>
            </div>
            <div className="space-y-4">
               <h4 className="font-bold text-sm">Product</h4>
               <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><Link href="#features" className="hover:text-primary transition-colors">Features</Link></li>
                  <li><Link href="#pricing" className="hover:text-primary transition-colors">Pricing</Link></li>
                  <li><Link href="/register" className="hover:text-primary transition-colors">Roadmap</Link></li>
               </ul>
            </div>
            <div className="space-y-4">
               <h4 className="font-bold text-sm">Company</h4>
               <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><Link href="#" className="hover:text-primary transition-colors">About Us</Link></li>
                  <li><Link href="#" className="hover:text-primary transition-colors">Careers</Link></li>
                  <li><Link href="#" className="hover:text-primary transition-colors">Contact</Link></li>
               </ul>
            </div>
            <div className="space-y-4">
               <h4 className="font-bold text-sm">Legal</h4>
               <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
                  <li><Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link></li>
                  <li><Link href="#" className="hover:text-primary transition-colors">Cookie Policy</Link></li>
               </ul>
            </div>
          </div>
          <div className="pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-muted-foreground">© 2026 SaaS Drive Inc. All rights reserved.</p>
            <div className="flex gap-6">
               <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">Twitter</Link>
               <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">GitHub</Link>
               <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">Discord</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
