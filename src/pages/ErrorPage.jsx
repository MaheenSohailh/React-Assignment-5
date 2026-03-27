import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Link } from "react-router-dom";

function ErrorPage() {
  const titleRef = useRef();
  const msgRef = useRef();
  const btnRef = useRef();

  useEffect(() => {
    gsap.from(titleRef.current, { y: -50, opacity: 0, duration: 1 });
    gsap.from(msgRef.current, { y: 30, opacity: 0, duration: 1, delay: 0.4 });
    gsap.from(btnRef.current, { scale: 0.8, opacity: 0, duration: 0.6, delay: 0.7 });
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 px-4 text-center">
      <h1 ref={titleRef} className="text-5xl font-bold text-yellow-600 mb-4">
        ❌ Error Loading Page
      </h1>
      <p ref={msgRef} className="text-gray-700 mb-6">
        Something went wrong. Please try again or return to home.
      </p>
      <Link
        ref={btnRef}
        to="/"
        className="px-6 py-3 bg-yellow-600 text-white rounded-lg hover:bg-yellow-500 "
      >
        Go Home
      </Link>
    </div>
  );
}

export default ErrorPage;