import { Briefcase, Code, User } from "lucide-react";

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-4 relative">
      {" "}
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          About <span className="text-primary"> Me</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">
              Full-Stack Developer & AI Engineer
            </h3>

            <p className="text-muted-foreground">
            I specialize in building scalable full-stack applications and AI-driven solutions. My experience spans software development, machine learning, computer vision, and retrieval-augmented generation (RAG) systems, with a focus on solving real-world challenges through intelligent and efficient software.
            </p>

            <p className="text-muted-foreground">
            I am passionate about designing impactful solutions that combine AI and software engineering, continuously exploring emerging technologies in large language models, deep learning, and modern web development to deliver innovative and scalable applications.
            </p>

          </div>

          <div className="grid grid-cols-1 gap-6">
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Code className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">Full-Stack Development</h4>
                  <p className="text-muted-foreground">
                  Building scalable and responsive web applications with modern technologies.
                  </p>
                </div>
              </div>
            </div>
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <User className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">AI & Machine Learning</h4>
                  <p className="text-muted-foreground">
                   Developing intelligent solutions using deep learning, computer vision, and NLP.
                  </p>
                </div>
              </div>
            </div>
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Briefcase className="h-6 w-6 text-primary" />
                </div>

                <div className="text-left">
                  <h4 className="font-semibold text-lg">Industry Experience</h4>
                  <ul className="text-muted-foreground list-disc ml-5 space-y-1">
                  <li>Perficient – Software Development Intern</li>
                  <li>NIT Trichy – AI/ML Intern</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};