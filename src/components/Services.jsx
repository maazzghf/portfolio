import { FaCheck, FaRocket, FaCode, FaCogs, FaUserShield } from "react-icons/fa";
import { motion } from "framer-motion";

export default function Services() {
  const packs = [
    {
      title: "Vitrine Pack (WordPress)",
      icon: <FaRocket className="text-emerald-500 dark:text-emerald-400 text-2xl" />,
      tag: "Speed & Efficiency",
      color: "border-emerald-500/20 dark:border-emerald-500/30",
      glow: "hover:shadow-emerald-500/10 dark:hover:shadow-emerald-500/20",
      suitable: "SMEs, Cafés, Restaurants, and Professional Portfolios.",
      features: [
        "WordPress Installation & Configuration",
        "Professional Design (Premium Templates)",
        "Up to 5 Optimized Pages",
        "Contact Form & Google Maps Integration",
        "100% Responsive Design (Mobile First)",
        "Basic SEO (Google Indexing)",
        "User Training (Easy Content Management)",
      ],
      price: "Starting from $153",
      duration: "5 – 10 Days",
    },
    {
      title: "Custom Pack (Laravel/Full-Stack)",
      icon: <FaCode className="text-blue-500 dark:text-blue-400 text-2xl" />,
      tag: "Performance & Scalability",
      color: "border-blue-500/20 dark:border-blue-500/30",
      glow: "hover:shadow-blue-500/10 dark:hover:shadow-blue-500/20",
      suitable: "E-commerce, Startups, SaaS, and Complex Web Apps.",
      features: [
        "100% Custom Development (No Templates)",
        "Ultra-fast Laravel Architecture",
        "Personalized Admin Dashboard",
        "Secure Database Management",
        "Advanced Authentication Systems",
        "Performance Optimization (Core Web Vitals)",
        "Advanced Security (Anti-XSS, CSRF Protection)",
      ],
      price: "Starting from $383",
      duration: "3 – 6 Weeks",
    },
    {
      title: "Additional Solutions",
      icon: <FaCogs className="text-amber-500 dark:text-amber-400 text-2xl" />,
      tag: "Support & Growth",
      color: "border-amber-500/20 dark:border-amber-500/30",
      glow: "hover:shadow-amber-500/10 dark:hover:shadow-amber-500/20",
      features: [
        "Hosting + Domain Registration (.ma / .com)",
        "Monthly Maintenance & Security Updates",
        "Custom UI/UX Design (Figma)",
        "Advanced SEO & Analytics Setup",
        "Website Redesign & Modernization",
      ],
      price: "Upon Request",
      duration: "Flexible",
    },
    {
      title: "Why Work With Me?",
      icon: <FaUserShield className="text-purple-500 dark:text-purple-400 text-2xl" />,
      tag: "Commitment",
      color: "border-purple-500/20 dark:border-purple-500/30",
      glow: "hover:shadow-purple-500/10 dark:hover:shadow-purple-500/20",
      features: [
        "Full Stack Expertise (Laravel & React)",
        "Clean, Maintainable, and Documented Code",
        "Strict Adherence to Deadlines",
        "Post-Delivery Technical Support",
        "Tailored Solutions for Your Business Goals",
      ],
    },
  ];

  return (
    <section id="services" className="px-6 py-20 text-gray-900 dark:text-white transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 tracking-tight">
            Plans & <span className="text-emerald-600 dark:text-emerald-500">Pricing</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Professional web solutions tailored to your needs, focusing on high performance and modern design.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {packs.map((pack, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`relative group border ${pack.color} rounded-2xl p-8 transition-all duration-300 ${pack.glow} bg-gray-50 dark:bg-transparent hover:shadow-xl`}
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-500 mb-2 block">
                    {pack.tag}
                  </span>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{pack.title}</h3>
                </div>
                <div className="p-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg group-hover:scale-110 transition-transform shadow-sm">
                  {pack.icon}
                </div>
              </div>

              {pack.suitable && (
                <p className="mb-6 text-sm text-gray-600 dark:text-gray-400 italic">
                  <span className="text-gray-900 dark:text-gray-200 not-italic font-medium">Ideal for:</span> {pack.suitable}
                </p>
              )}

              <ul className="space-y-4 mb-8">
                {pack.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-700 dark:text-gray-300 text-sm">
                    <FaCheck className="text-blue-600 dark:text-blue-500 mt-1 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {(pack.price || pack.duration) && (
                <div className="pt-6 border-t border-gray-200 dark:border-gray-800 flex flex-wrap justify-between items-center gap-4">
                  {pack.price && (
                    <div>
                      <p className="text-xs text-gray-500 uppercase">Tariff</p>
                      <p className="text-lg font-bold text-gray-900 dark:text-white">{pack.price}</p>
                    </div>
                  )}
                  {pack.duration && (
                    <div className="text-right">
                      <p className="text-xs text-gray-500 uppercase">Estimated Delivery</p>
                      <p className="text-sm font-medium text-gray-700 dark:text-gray-300">{pack.duration}</p>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}