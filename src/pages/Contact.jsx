export default function Contact() {
  return (
    <div className="text-gray-800 py-8 px-6 md:px-16">
      {/* Top Info */}
      <p className="uppercase text-xs tracking-widest text-orange-500 mb-2">
        Location
      </p>
      <h1 className="text-3xl font-extrabold text-black mb-6">Contact Me</h1>
      <p className="text-gray-600 mb-10">
        If you’d like to talk about a project, our work or anything else then
        get in touch.
      </p>

      <div className="text-sm space-y-4 mb-12">
        <p>
          <strong>Phone :</strong>{" "}
          <a href="tel:+9779851237323" className="text-orange-500">
            +977-9808922265
          </a>
        </p>
        <p>
          <strong>Email :</strong>{" "}
          <a
            href="mailto:prajwaldeshar11@gmail.com"
            className="text-orange-500"
          >
            prajwaldeshar11@gmail.com
          </a>
        </p>
        <p>
          <strong>Address :</strong> Sydney, Australia.
        </p>
      </div>

      <hr className="my-12" />

      {/* Contact Form */}
      <h2 className="text-md font-semibold mb-6">Get in touch</h2>
      <form className="space-y-6 max-w-xl mb-10">
        <input
          type="text"
          name="name"
          placeholder="Name *"
          className="w-full bg-gray-100 px-4 py-3 outline-none"
        />
        <input
          type="email"
          name="email"
          placeholder="Email *"
          className="w-full bg-gray-100 px-4 py-3 outline-none"
        />
        <textarea
          name="message"
          rows="5"
          placeholder="Message *"
          className="w-full bg-gray-100 px-4 py-3 outline-none"
        />
        <button
          type="submit"
          className="bg-black text-white px-6 py-3 text-sm hover:bg-orange-500 transition"
        >
          Say Hello
        </button>
      </form>

      {/* Bottom Footer Text */}
      <div className="border-t pt-6 text-sm text-center text-gray-600">
        ©2025{" "}
        <span className="text-orange-500 font-semibold">Prajwal Deshar</span>.
        All Rights Reserved.
      </div>
    </div>
  );
}
