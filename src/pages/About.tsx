import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { CheckCircle, Award, Users, Target } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const About = () => {
  const values = [
    {
      icon: Award,
      title: "Excellence",
      description: "We are committed to delivering the highest standards of care, ensuring precision, quality, and dedication in every service we provide.",
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "We believe in working together—patients, families, and healthcare professionals—to create a supportive environment that leads to better outcomes.",
    },
    {
      icon: Target,
      title: "Innovation",
      description: "We embrace new ideas, modern technologies, and forward-thinking solutions to continuously enhance the way healthcare is delivered.",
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
              About GESA
            </h1>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            <b>BUILDING A FOUNDATION FOR LIFELONG WELLNESS </b>
          </p>
          <p className="text-lg text-muted-foreground mb-12 leading-relaxed">
            Our health programs are designed to empower students with the knowledge, skills, and habits
they need for optimal physical and mental well-being throughout their academic journey and
beyond. <br />
• Nutrition Education & Healthy Eating <br />
• Physical Fitness & Movement <br />
• Mental Health & Emotional Wellness <br />
• Health & Hygiene Practices <br />
• Safety & Injury Prevention <br />

          </p>


          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            <b>IMPLEMENTATION APPROACH</b>
          </p>
          <p className="text-lg text-muted-foreground mb-12 leading-relaxed">
            Our certified health educators work closely with teachers, administrators, and families to
integrate health education seamlessly into the school environment. Programs are aligned with
educational standards while remaining engaging and age-appropriate.
          </p>

          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            <b>GET STARTED TODAY</b>
          </p>
          <p className="text-lg text-muted-foreground mb-12 leading-relaxed">
            Contact us to learn how we can customize a health program that meets your school's unique
needs and helps every student thrive. Together, we can create a healthier, happier school
community where learning flourishes

          </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-8 font-['Playfair_Display'] text-foreground">
              PROGRAM COMPONENTS
            </h2>
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                <b>1.Nutrition Education & Healthy Eating</b>
              </p>
              <p>
                Students learn about balanced nutrition through interactive workshops, cooking demonstrations,
and hands-on activities. Our program covers understanding food groups, reading nutrition labels,
making healthy snack choices, and developing positive relationships with food. We also provide
guidance on managing food allergies and accommodating diverse dietary needs. 
              </p>
              <p>
                <b>2.Physical Fitness & Movement</b>
              </p>
              <p>Beyond traditional physical education, our program emphasizes the joy of movement through
diverse activities including yoga, dance, sports skills, and outdoor adventures. Students discover
activities they enjoy while building strength, coordination, and cardiovascular health. We focus on
inclusive activities that accommodate all ability levels. </p>
<p><b>3.Mental Health & Emotional Wellness</b></p>
<p>Age-appropriate mental health education helps students understand emotions, develop coping
strategies, and build resilience. Topics include stress management, mindfulness techniques,
building self-esteem, recognizing when to seek help, and creating supportive peer relationships. </p>
<p><b>4.Health & Hygiene Practices</b></p>
<p>Students learn essential hygiene habits including proper handwashing, dental care, personal
cleanliness, and understanding how germs spread. Our program also covers age appropriate topics
about body changes, sleep hygiene, and maintaining healthy environments. </p>
<p><b>5.Safety & Injury Prevention</b></p>
<p>Comprehensive safety education covers topics such as playground safety, bicycle helmet use,
internet safety, anti-bullying strategies, and basic first aid skills. Students learn to identify potential
hazards and make safe choices in various environments.</p>

            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 font-['Playfair_Display'] text-foreground">
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card key={index} className="shadow-soft border-border hover:shadow-hover transition-shadow">
                  <CardContent className="p-8 text-center">
                    <div className="mb-4 inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold mb-3 text-foreground">{value.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 font-['Playfair_Display'] text-foreground">
              Why Choose GESA
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                " 7+ years of industry experience",
                "20+ successful events delivered",
                "Award-winning team of professionals",
                "Personalized approach to every event",
                "Comprehensive end-to-end services",
                "Strong vendor relationships",
                "Attention to every detail",
                "high-quality care with a commitment to your well-being",
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-primary flex-shrink-0" />
                  <span className="text-foreground font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
