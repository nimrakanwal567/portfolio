
const Footer = () => {
  return (
    <footer className="bg-[#262B40] px-6 sm:px-10 lg:px-20 py-6">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-5">

        <div className="text-center sm:text-left">
          <p className="text-white text-sm sm:text-base">
            Copyright &copy; 2026 by{" "}
            <span className="text-[#d859f4] font-semibold">
              @nimrakanwal567
            </span>{" "}
            | All Rights Reserved.
          </p>
        </div>

        <div>
          <a
            href="#home"
            aria-label="Back to top"
            className="w-11 h-11 bg-[#8f59f4] text-[#191f36] rounded-lg flex items-center justify-center text-xl hover:bg-white transition duration-300"
          >
            <i className="fa-solid fa-angle-up"></i>
          </a>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
