function NotFound() {
  return (
    <div className="pt-16 flex flex-col items-center justify-center text-center px-4">

      {/* Video */}
      <video
        autoPlay
        loop
        muted
        className=" rounded-lg shadow-lg mb-6"
      >
        <source src="/error-video.mp4" type="video/mp4" />
      </video>

    </div>
  );
}

export default NotFound;