import { ArrowRight } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Edge AI-Based Automotive Rodent Detection and Prevention System (Patent)",
    image: "/projects/project1.png",
    tags: ["YOLOv8","OpenCV","Raspberry Pi5","GPIO","Python","Javascript"],
  },
  {
    id: 2,
    title: "S Cart E-Commerce Platform using MERN Stack",
    image: "/projects/project2.png",
    tags: ["React.js", "Express.js", "Node.js", "MongoDB", "Postman"],
  },
  {
    id: 3,
    title: "Multimodal Knowledge Retrieval System using RAG",
    image: "/projects/project3.png",
    tags: ["Python","Hugging Face","Langchain","FasterWhisperParser","Langgraph","VectorDatabase","Streamlit"],
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Featured <span className="text-primary">Projects</span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Here are some of my recent projects. Each project was carefully
          crafted with attention to detail, performance, and user experience.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-semibold mb-2">
                  {project.title}
                </h3>

              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="https://github.com/SANJAYintrinsic"
            target="_blank"
            rel="noopener noreferrer"
            className="cosmic-button w-fit flex items-center mx-auto gap-2"
          >
            Check My GitHub <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};