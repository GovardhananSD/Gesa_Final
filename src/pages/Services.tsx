import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  HeartPulse,
  UserRound,
  Brain,
  Apple,
  Salad,
  Stethoscope,
  Pill,
  Eye,
  SmilePlus,
  ClipboardCheck,
  BarChart3,
  Activity,
} from "lucide-react";

const Services = () => {
  const services = [
  {
    icon: HeartPulse,
    title: "Annual Health Check-Up",
    description:
      "Comprehensive yearly health assessments to monitor your overall wellness and detect early signs of illness through thorough screenings and tests.",
    features: ["Full body screening", "Blood tests", "Vital signs monitoring", "Health report"],
  },
  {
    icon: UserRound,
    title: "Counsellor",
    description:
      "Professional counseling services to support your emotional well-being and help you navigate life's challenges with compassionate guidance.",
    features: ["Individual sessions", "Stress management", "Life coaching", "Emotional support"],
  },
  {
    icon: Brain,
    title: "Psychologist",
    description:
      "Expert psychological care for mental health concerns, offering evidence-based therapy and personalized treatment plans.",
    features: ["Cognitive therapy", "Behavioral assessment", "Mental health evaluation", "Therapy sessions"],
  },
  {
    icon: Apple,
    title: "Nutritionist",
    description:
      "Personalized nutrition counseling to help you achieve your health goals through balanced meal plans and dietary guidance.",
    features: ["Diet planning", "Nutritional assessment", "Weight management", "Lifestyle coaching"],
  },
  {
    icon: Salad,
    title: "Dietician",
    description:
      "Clinical dietary expertise for medical nutrition therapy, helping manage health conditions through specialized meal planning.",
    features: ["Medical diet plans", "Disease management", "Calorie tracking", "Supplement advice"],
  },
  {
    icon: Stethoscope,
    title: "Doctor Consultation",
    description:
      "Access to qualified physicians for general health consultations, diagnosis, and treatment recommendations.",
    features: ["General check-ups", "Diagnosis", "Treatment plans", "Referrals"],
  },
  {
    icon: Pill,
    title: "Medicines",
    description:
      "Convenient access to prescribed medications with guidance on proper usage, dosage, and potential interactions.",
    features: ["Prescription fulfillment", "Medication guidance", "Dosage instructions", "Refill reminders"],
  },
  {
    icon: Eye,
    title: "Eye Check-Up",
    description:
      "Comprehensive eye examinations to assess vision health, detect eye diseases, and provide corrective solutions.",
    features: ["Vision testing", "Eye disease screening", "Prescription glasses", "Contact lens fitting"],
  },
  {
    icon: SmilePlus,
    title: "Dental Check-Up",
    description:
      "Complete dental examinations for oral health assessment, preventive care, and treatment of dental conditions.",
    features: ["Oral examination", "Teeth cleaning", "Cavity detection", "Gum health check"],
  },
  {
    icon: ClipboardCheck,
    title: "Health Passport",
    description:
      "Digital health records management system to store, track, and access your complete medical history securely.",
    features: ["Medical records", "Health history", "Document storage", "Easy access"],
  },
  {
    icon: BarChart3,
    title: "Analytics",
    description:
      "Advanced health analytics and insights to track your wellness journey and make informed health decisions.",
    features: ["Health trends", "Progress tracking", "Risk assessment", "Personalized insights"],
  },
  {
    icon: Activity,
    title: "Overall Health Check-Up",
    description:
      "Extensive full-body health evaluation covering all major systems for a complete picture of your health status.",
    features: ["Complete body scan", "Organ function tests", "Comprehensive blood work", "Detailed health report"],
  },
];


  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-secondary/30 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 font-['Playfair_Display'] text-foreground">
              Our Services
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Comprehensive event planning and management solutions tailored to your needs
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card
                  key={index}
                  className="shadow-soft border-border hover:shadow-hover transition-all duration-300"
                >
                  <CardContent className="p-8">
                    <div className="mb-4 inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold mb-3 text-foreground">{service.title}</h3>
                    <p className="text-muted-foreground mb-4 leading-relaxed">{service.description}</p>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-foreground">
                          <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6 font-['Playfair_Display']">
            GET STARTED TODAY
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Contact us to learn how we can customize a health program that meets your school's unique needs
and helps every student thrive. Together, we can create a healthier, happier school community
where learning flourishes.
          </p>
          <Button size="lg" variant="secondary" asChild>
            <Link to="/contact">Get Started</Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;
