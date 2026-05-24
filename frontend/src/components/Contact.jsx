import { useEffect, useState } from "react";
import emailjs from "@emailjs/browser";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { Mail, Linkedin, Send, Paperclip, AlertCircle } from "lucide-react";
import { fileToDataUri } from "../services/api";

const PUBLIC_KEY = process.env.REACT_APP_EMAILJS_PUBLIC_KEY;
const SERVICE_ID = process.env.REACT_APP_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = process.env.REACT_APP_EMAILJS_TEMPLATE_ID;
const RECEIVER = process.env.REACT_APP_CONTACT_EMAIL || "sohafarzeen@gmail.com";

export default function Contact({ profile }) {
  const [form, setForm] = useState({
    from_name: "",
    from_email: "",
    subject: "",
    message: "",
  });
  // Attachment removed
  const [sending, setSending] = useState(false);
  const configured = Boolean(PUBLIC_KEY && SERVICE_ID && TEMPLATE_ID);

  useEffect(() => {
    if (configured) emailjs.init({ publicKey: PUBLIC_KEY });
  }, [configured]);

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.from_name || !form.from_email || !form.subject || !form.message) {
      toast.error("Please fill all fields.");
      return;
    }
    if (!configured) {
      toast.error("Contact form is not configured. See README for EmailJS setup.");
      return;
    }
    setSending(true);
    try {
      // Attachment removed
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, {
        to_email: RECEIVER,
        from_name: form.from_name,
        from_email: form.from_email,
        reply_to: form.from_email,
        subject: form.subject,
        message: form.message,
      });
      toast.success("Message sent. Farzeen will reply soon.");
      setForm({ from_name: "", from_email: "", subject: "", message: "" });
    } catch (err) {
      console.error(err);
      toast.error("Failed to send. Try again or email directly.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative px-6 sm:px-12 lg:px-24 py-24 lg:py-36 overflow-hidden"
      data-testid="contact-section"
    >
      <div
        className="absolute inset-0 z-0 opacity-30"
        style={{
          backgroundImage:
            "url(https://static.prod-images.emergentagent.com/jobs/3d15a842-77ee-435d-a2cb-c91ac8172f46/images/bd074718861fe2446f4ada590415e859c5f0eea8c22ec337d8c9893971648612.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#0A0A0C] via-[#0A0A0C]/85 to-[#0A0A0C]" />

      <div className="relative z-10 grid lg:grid-cols-[1fr_1.4fr] gap-16 items-start">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="label-eyebrow mb-4">— Let's talk</p>
          <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight leading-tight max-w-xl">
  Open to opportunities,
  <br />
  <span className="italic text-[#9EB2A2]">
    collaborations and conversations.
  </span>
</h2>
          <p className="mt-6 text-[#A1A1AA] leading-relaxed max-w-md">
            If you have a project in mind, a role to discuss, or simply want to say hi — feel free to send a message. I’m always excited to connect with people, ideas, and creative possibilities.          
          </p>

          <div className="mt-10 space-y-4 text-sm">
            <a
              href={`mailto:${profile?.email || RECEIVER}`}
              className="flex items-center gap-3 text-[#D4D4D8] hover:text-white"
              data-testid="contact-email-link"
            >
              <Mail className="h-4 w-4 text-[#7A907C]" />
              {profile?.email || RECEIVER}
            </a>
            <a
              href={profile?.linkedin || "#"}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 text-[#D4D4D8] hover:text-white"
              data-testid="contact-linkedin-link"
            >
              <Linkedin className="h-4 w-4 text-[#5F7A8C]" />
              LinkedIn
            </a>
          </div>

          {!configured && (
            <div className="mt-8 flex gap-3 p-4 border border-[#9EB2A2]/30 bg-[#9EB2A2]/5 rounded-md">
              <AlertCircle className="h-4 w-4 text-[#9EB2A2] shrink-0 mt-0.5" />
              <p className="text-xs text-[#A1A1AA] leading-relaxed">
                The form is not yet configured. Add your EmailJS keys to{" "}
                <span className="font-mono-tech text-[#9EB2A2]">frontend/.env</span> — see README.
              </p>
            </div>
          )}
        </motion.div>

        <motion.form
          onSubmit={submit}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="glass rounded-2xl p-7 lg:p-10 space-y-5"
          data-testid="contact-form"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <Field
              label="Your Name"
              value={form.from_name}
              onChange={update("from_name")}
              testid="contact-name"
            />
            <Field
              label="Your Email"
              type="email"
              value={form.from_email}
              onChange={update("from_email")}
              testid="contact-email"
            />
          </div>
          <Field
            label="Subject"
            value={form.subject}
            onChange={update("subject")}
            testid="contact-subject"
          />
          <div>
            <label className="label-eyebrow block mb-2">Message</label>
            <textarea
              rows={6}
              value={form.message}
              onChange={update("message")}
              data-testid="contact-message"
              className="w-full bg-[#0A0A0C] border border-white/10 focus:border-[#7A907C] outline-none rounded-md px-4 py-3 text-sm text-white resize-none transition-colors"
            />
          </div>

          {/* Attachment field removed */}

          <button
            type="submit"
            disabled={sending}
            data-testid="contact-submit"
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#7A907C] hover:bg-white hover:text-black disabled:opacity-50 text-white px-8 py-3.5 text-xs tracking-[0.25em] uppercase transition-all"
          >
            {sending ? "Sending…" : "Send Message"}
            <Send className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.form>
      </div>
    </section>
  );
}

function Field({ label, value, onChange, type = "text", testid }) {
  return (
    <div>
      <label className="label-eyebrow block mb-2">{label}</label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        data-testid={testid}
        className="w-full bg-[#0A0A0C] border border-white/10 focus:border-[#7A907C] outline-none rounded-md px-4 py-3 text-sm text-white transition-colors"
      />
    </div>
  );
}
