import { useEffect, useRef } from "react";
import gsap from "gsap";

function Contact() {

    const titleRef = useRef();
    const formRef = useRef();

    useEffect(() => {

        gsap.from(titleRef.current, {
            y: -50,
            opacity: 0,
            duration: 1
        });

        gsap.from(formRef.current, {
            y: 80,
            opacity: 0,
            duration: 1,
            delay: 0.4
        });

    }, []);

    return (
        <div className="pt-16 flex items-center justify-center bg-gray-100 px-4">

            <div className="bg-white shadow-xl rounded-xl p-8 max-w-lg w-full">

                <h2
                    ref={titleRef}
                    className="text-3xl font-bold text-center mb-6 text-gray-800"
                >
                    Contact Us
                </h2>

                {/* Form */}
                <form ref={formRef} className="space-y-4">

                    <input
                        type="text"
                        placeholder="Your Name"
                        required
                        className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                    />

                    <input
                        type="email"
                        placeholder="Your Email"
                        required
                        className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                    />

                    <textarea
                        placeholder="Your Message"
                        rows="4"
                        required
                        className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                    ></textarea>

                    <button
                        type="submit"
                        className="w-full bg-yellow-600 text-white py-2 rounded-lg hover:bg-yellow-500 transition cursor-pointer"
                    >
                        Send Message
                    </button>

                </form>

            </div>

        </div>
    );
}

export default Contact;