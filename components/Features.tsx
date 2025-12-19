import { Leaf, FlaskConical, UserCheck, Truck, Shield, Heart } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: Leaf,
      title: "100% Natural & Sustainable",
      description: "Every ingredient is carefully sourced from nature with zero compromise on environmental impact. Our sustainable packaging reflects our commitment to the planet."
    },
    {
      icon: FlaskConical,
      title: "Clinically Proven Formulations",
      description: "Science meets nature in our lab-tested formulas. Each product undergoes rigorous clinical trials to ensure maximum efficacy for your skin."
    },
    {
      icon: UserCheck,
      title: "Personalized Skincare Routines",
      description: "Your skin is unique, and so should be your routine. Our expert team creates customized regimens tailored to your specific skin needs and goals."
    },
    {
      icon: Truck,
      title: "Convenient Subscription Delivery",
      description: "Never run out of your favorite products again. Our flexible subscription service delivers fresh skincare essentials right to your doorstep."
    },
    {
      icon: Shield,
      title: "100% Satisfaction Guarantee",
      description: "Love your skin transformation or get your money back. We stand behind every product with our unconditional satisfaction promise."
    },
    {
      icon: Heart,
      title: "Inclusive & Accessible",
      description: "Beautiful skin for everyone. Our diverse product range caters to all skin types, tones, and concerns with gentle, effective formulations."
    }
  ];

  return (
    <section id="features" className="py-20 px-4 bg-gradient-to-br from-orange-50 via-white to-pink-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Why Choose{' '}
            <span className="bg-gradient-to-r from-primary-500 to-accent-500 bg-clip-text text-transparent">
              Bloom & Wild
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Discover the perfect blend of nature's wisdom and scientific innovation, 
            crafted for your unique skincare journey
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
            >
              <div className="mb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-100 to-accent-100 rounded-xl group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-8 h-8 text-primary-500 group-hover:text-accent-500 transition-colors duration-300" />
                </div>
              </div>
              
              <h3 className="text-xl font-semibold text-gray-900 mb-4 group-hover:text-primary-500 transition-colors duration-300">
                {feature.title}
              </h3>
              
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
              
              <div className="mt-6 w-full h-1 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full w-0 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full group-hover:w-full transition-all duration-500 ease-out"></div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-primary-500 to-accent-500 text-white px-6 py-3 rounded-full font-medium shadow-lg">
            <Heart className="w-5 h-5" />
            <span>Join thousands of happy customers</span>
          </div>
        </div>
      </div>
    </section>
  );
}