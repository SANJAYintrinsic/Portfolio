import { Mail, Phone } from "lucide-react";

export const ContactSection = () => {
  return (
    <section id="contact" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Get In <span className="text-primary">Touch</span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Have a project in mind or want to collaborate? Feel free to reach out.
        </p>

        <div className="max-w-3xl mx-auto">
          <h3 className="text-2xl font-semibold text-center mb-8">
            Contact Information
          </h3>

          <div className="flex flex-col md:flex-row justify-center items-center gap-12">
            {/* Email */}
            <div className="flex flex-col items-center text-center space-y-2">
              <div className="p-3 rounded-full bg-primary/10">
                <Mail className="h-6 w-6 text-primary" />
              </div>

              <h4 className="font-medium">Email</h4>

              <p className="text-muted-foreground">
              sanjay.s261004@gmail.com
              </p>
            </div>

            {/* Phone */}
            <div className="flex flex-col items-center text-center space-y-2">
              <div className="p-3 rounded-full bg-primary/10">
                <Phone className="h-6 w-6 text-primary" />
              </div>

              <h4 className="font-medium">Phone</h4>

              <p className="text-muted-foreground">
                9842568761
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};