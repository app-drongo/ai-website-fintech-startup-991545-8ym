'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Shield, TrendingUp, Zap, BarChart3, Lock, Globe } from 'lucide-react';

const DEFAULT_FEATURES = {
  sectionTitle: 'Powerful Features for Modern Finance',
  sectionSubtitle: 'Everything you need to manage, optimize, and scale your financial operations',
  features: [
    {
      icon: 'Shield',
      title: 'Advanced Security',
      description:
        'Bank-grade encryption and multi-layer security protocols protect your financial data with enterprise-level protection.',
      badge: 'Enterprise',
    },
    {
      icon: 'TrendingUp',
      title: 'Smart Analytics',
      description:
        'AI-powered insights and predictive analytics help you make informed decisions and optimize your financial performance.',
      badge: 'AI-Powered',
    },
    {
      icon: 'Zap',
      title: 'Real-time Processing',
      description:
        'Lightning-fast transaction processing and instant settlements keep your business moving at the speed of digital commerce.',
      badge: 'Instant',
    },
    {
      icon: 'BarChart3',
      title: 'Advanced Reporting',
      description:
        'Comprehensive financial reports and customizable dashboards provide deep insights into your business metrics.',
      badge: 'Pro',
    },
    {
      icon: 'Lock',
      title: 'Compliance Ready',
      description:
        'Built-in compliance tools and automated reporting ensure you meet all regulatory requirements effortlessly.',
      badge: 'Certified',
    },
    {
      icon: 'Globe',
      title: 'Global Reach',
      description:
        'Multi-currency support and international payment processing enable seamless global business operations.',
      badge: 'Worldwide',
    },
  ],
} as const;

type FeaturesProps = Partial<typeof DEFAULT_FEATURES>;

export default function Features(props: FeaturesProps) {
  const config = { ...DEFAULT_FEATURES, ...props };

  const getIcon = (iconName: string) => {
    const icons = {
      Shield,
      TrendingUp,
      Zap,
      BarChart3,
      Lock,
      Globe,
    };
    const IconComponent = icons[iconName as keyof typeof icons] || Shield;
    return <IconComponent className="h-8 w-8" />;
  };

  return (
    <section id="features" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="sectionTitle">{config.sectionTitle}</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="sectionSubtitle">{config.sectionSubtitle}</span>
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {config.features.map((feature, idx) => (
            <Card
              key={idx}
              className="bg-card text-card-foreground border-border hover:bg-accent/5 transition-colors duration-300 group"
            >
              <CardContent className="p-8">
                {/* Icon and Badge */}
                <div className="flex items-start justify-between mb-6">
                  <div className="bg-primary/10 text-primary p-3 rounded-lg group-hover:bg-primary/20 transition-colors duration-300">
                    {getIcon(feature.icon)}
                  </div>
                  <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                    <span data-editable={`features[${idx}].badge`}>{feature.badge}</span>
                  </Badge>
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold">
                    <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    <span data-editable={`features[${idx}].description`}>
                      {feature.description}
                    </span>
                  </p>
                </div>

                {/* Hover Effect Line */}
                <div className="mt-6 h-1 bg-gradient-to-r from-primary to-accent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-muted text-muted-foreground p-8 rounded-lg border border-border">
            <p className="text-lg mb-4">Ready to transform your financial operations?</p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <span className="bg-primary/10 text-primary px-3 py-1 rounded-full">
                99.9% Uptime
              </span>
              <span className="bg-primary/10 text-primary px-3 py-1 rounded-full">
                24/7 Support
              </span>
              <span className="bg-primary/10 text-primary px-3 py-1 rounded-full">
                SOC 2 Compliant
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
