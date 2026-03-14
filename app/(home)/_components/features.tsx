import { featuresList } from "@/static/features-list";

export default function Features() {
  return (
    <section className="py-20 px-4 bg-gray-100" id="features">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            Everything you need to summarize
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Powerful features designed to make summarizing effortless and
            efficient.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Feature 1 */}
          {featuresList.map((feature, index) => (
            <div
              className="bg-card rounded-xl p-6 hover:shadow-lg transition-shadow"
              key={index}
            >
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
