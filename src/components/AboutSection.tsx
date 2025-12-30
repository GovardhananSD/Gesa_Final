import { CheckCircle } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const AboutSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const features = [
    "7+ Years of Excellence",
    "20+ Successful Events",
    "Expert Team of Professionals",
    "Tailored Solutions",
  ];

  return (
    <section ref={sectionRef} className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className={`max-w-4xl mx-auto text-center ${isVisible ? "animate-fade-in" : "opacity-0"}`}>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 font-['Playfair_Display'] text-foreground">
            About GESA
          </h2>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            BUILDING A FOUNDATION FOR LIFELONG WELLNESS 
          </p>
          <p className="text-lg text-muted-foreground mb-12 leading-relaxed">
            Our health programs are designed to empower students with the knowledge, skills, and habits
            they need for optimal physical and mental well-being throughout their academic journey and
            beyond.
        </p>
        <ul className="text-lg text-muted-foreground leading-relaxed list-none p-0 m-0 space-y-2 mb-12">
  <li>• Nutrition Education & Healthy Eating</li>
  <li>• Physical Fitness & Movement</li>
  <li>• Mental Health & Emotional Wellness</li>
  <li>• Health & Hygiene Practices</li>
  <li>• Safety & Injury Prevention</li>
</ul>


          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            IMPLEMENTATION APPROACH
          </p>
          <p className="text-lg text-muted-foreground mb-12 leading-relaxed">
            Our certified health educators work closely with teachers, administrators, and families to
integrate health education seamlessly into the school environment. Programs are aligned with
educational standards while remaining engaging and age-appropriate.
          </p>

          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            GET STARTED TODAY
          </p>
          <p className="text-lg text-muted-foreground mb-12 leading-relaxed">
            Contact us to learn how we can customize a health program that meets your school's unique
needs and helps every student thrive. Together, we can create a healthier, happier school
community where learning flourishes

          </p>
          


          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex items-center gap-3 text-left"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0" />
                <span className="text-foreground font-medium">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
