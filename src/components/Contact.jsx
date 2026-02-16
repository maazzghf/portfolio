// Contact.jsx
import { motion } from "framer-motion";
import swal from 'sweetalert';


const Contact = () => {
  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);

    formData.append("access_key", "78d18e7f-e8e4-4fe3-bf89-17799c05eb0d");

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: json
    }).then((res) => res.json());

    if (res.success) {
      console.log("Success", res);
      swal({
        title: "Success",
        text: "Message Sent Successfully",
        icon: "success",
        button: "OK!",
      });
    }
  };
  return (
    <section id="contact" className="py-20 px-4 sm:px-10 bg-transparent">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Left Text */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center md:text-left"
        >
          <p className="text-green-500 text-sm font-medium">GET IN TOUCH</p>
          <h2 className="text-4xl sm:text-5xl font-orbitron font-bold dark:text-white text-black mt-4 leading-tight">
            Let's work <br /> together
          </h2>
          <p className="text-green-500 text-2xl mt-4">&lt;/&gt;</p>
        </motion.div>

        {/* Form */}
        <motion.form
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="bg-transparent border border-gray-300 dark:border-gray-600 rounded-xl p-6 shadow-lg"
          onSubmit={onSubmit}
        >
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Your email
            </label>
            <input
              type="email"
              name="email"
              placeholder="email@example.com"
              className="w-full bg-transparent border-b border-gray-400 dark:border-gray-500 text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400 px-2 py-2 outline-none focus:border-green-500 transition"
            />
          </div>
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Your name
            </label>
            <input
              type="text"
              name="name"
              placeholder="John Doe"
              className="w-full bg-transparent border-b border-gray-400 dark:border-gray-500 text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400 px-2 py-2 outline-none focus:border-green-500 transition"
            />
          </div>
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Your message
            </label>
            <textarea
              rows="4"
              name="message"
              placeholder="Type your message..."
              className="w-full bg-transparent border-b border-gray-400 dark:border-gray-500 text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400 px-2 py-2 outline-none focus:border-green-500 transition resize-none"
            ></textarea>
          </div>
          <button
            type="submit"
            className="bg-green-500 text-white font-bold px-6 py-2 rounded-md hover:bg-green-600 transition text-sm tracking-wider w-full"
          >
            SEND MESSAGE
          </button>
        </motion.form>
      </div>
    </section>
  );
};

export default Contact;
