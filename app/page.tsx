export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center min-h-screen w-full bg-gradient-to-b from-transparent to-gray-100 px-4">
        <div className="flex flex-col items-center space-y-3 text-center">
          <h1 className="text-5xl font-bold relative">
            <span className="relative inline-block">
              Nguyen Duy Phong
            </span>
          </h1>
          <p className="text-2xl text-gray-600 mt-4">
            NLP Engineer & LLM Specialist
          </p>
          <p className="max-w-lg text-gray-600">
            Dedicated to building advanced language models and NLP solutions.
            Passionate about pushing the boundaries of human-AI interaction
            through innovative language technologies.
          </p>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 w-full bg-white px-4" id="about">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8">About Me</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold mb-4">Background</h3>
              <p className="text-gray-600">
                With a strong foundation in computer science and machine
                learning, I specialize in developing AI solutions that solve
                real-world problems. Currently focused on natural language
                processing and LLM applications.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4">Skills</h3>
              <div className="flex flex-wrap gap-2">
                {[
                  "Python",
                  "PyTorch",
                  "Machine Learning",
                  "Deep Learning",
                  "NLP",
                  "FastAPI",
                  "Data Science",
                  "REST APIs",
                  "Docker",
                ].map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-gradient text-white rounded-full text-sm hover:scale-105 transition-transform"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 w-full bg-white px-4" id="contact">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8">Get In Touch</h2>
          <p className="text-gray-600 mb-6">
            Interested in collaborating on LLM projects or discussing NLP
            solutions? Let&apos;s connect and explore the possibilities of
            language AI together!
          </p>
          <div className="flex justify-center gap-4">
            <div className="gradient-border">
              <a
                href="mailto:phong.ai@example.com"
                className="block px-6 py-3 bg-white text-gray-900 rounded-full hover:bg-gray-50 transition-colors"
              >
                Email Me
              </a>
            </div>
            <div className="gradient-border">
              <a
                href="https://linkedin.com/in/phongai"
                className="block px-6 py-3 bg-white text-gray-900 rounded-full hover:bg-gray-50 transition-colors"
              >
                LinkedIn
              </a>
            </div>
            <div className="gradient-border">
              <a
                href="https://github.com/phongai"
                className="block px-6 py-3 bg-white text-gray-900 rounded-full hover:bg-gray-50 transition-colors"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
