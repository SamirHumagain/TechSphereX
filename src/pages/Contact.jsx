import { useEffect, useState } from "react";
import "./Contact.scss";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";
import { EMAILJS_TEMPLATES, sendEmail } from "../utils/emailService";
import { validateField, validateForm } from "../utils/formValidation";

const STATUS_AUTO_DISMISS_MS = 5000;

const FORM_FIELDS = [
  { name: "name", label: "Full Name", type: "text" },
  { name: "email", label: "Email Address", type: "email" },
  { name: "phone", label: "Mobile Number", type: "tel" },
  { name: "message", label: "Message", type: "textarea", rows: 5 },
];

const validationRules = {
  name: { required: true, minLength: 3, label: "Full Name" },
  email: { required: true, email: true, label: "Email Address" },
  phone: { required: true, phone: true, label: "Mobile Number" },
  message: { required: true, minLength: 10, label: "Message" },
};

const ERROR_TEXT_STYLE = {
  display: "block",
  marginTop: "6px",
  fontSize: "13px",
  color: "#ff6b6b",
};

export default function Contact() {
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});
  const [isSending, setIsSending] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  useEffect(() => {
    if (!submitStatus) return undefined;

    const timerId = setTimeout(() => {
      setSubmitStatus(null);
    }, STATUS_AUTO_DISMISS_MS);

    return () => clearTimeout(timerId);
  }, [submitStatus]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: validateField(value, validationRules[name], name),
      }));
    }

    if (submitStatus) {
      setSubmitStatus(null);
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    const fieldError = validateField(value, validationRules[name], name);

    setErrors((prev) => ({
      ...prev,
      [name]: fieldError,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSending) return;

    const validationErrors = validateForm(formData, validationRules);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitStatus(null);
      return;
    }

    setIsSending(true);
    setSubmitStatus(null);

    const templateParams = {
      name: String(formData.name ?? "").trim(),
      email: String(formData.email ?? "").trim(),
      phone: String(formData.phone ?? "").trim(),
      message: String(formData.message ?? "").trim(),
    };

    try {
      await sendEmail(templateParams, EMAILJS_TEMPLATES.CONTACT);

      setSubmitStatus({
        type: "success",
        text: "Message sent successfully!",
      });
      setFormData({});
      setErrors({});
    } catch (error) {
      console.error("EmailJS error:", error);
      setSubmitStatus({
        type: "error",
        text: "Failed to send message. Please try again later.",
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="contact-page">
      <section className="page-hero">
        <div className="page-title-row">
          <div className="page-icon-badge">
            <svg viewBox="0 0 24 24">
              <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
            </svg>
          </div>
          <h1>CONTACT US</h1>
        </div>
        <span className="subtitle">Let's Start a Conversation</span>
        <p>
          Have a question or a project in mind? We'd love to hear from you. Get
          in touch with our team today.
        </p>
      </section>

      <section className="contact-page__body">
        <div className="container">
          <div className="contact-page__inner">
            <div className="contact-page__info">
              <div className="contact-page__info-card">
                <div className="contact-page__info-icon">
                  {" "}
                  <FaEnvelope />
                </div>
                <div>
                  <h4>Drop a Line</h4>
                  <p>info@techspherex.online </p>
                </div>
              </div>
              <div className="contact-page__info-card">
                <div className="contact-page__info-icon">
                  {" "}
                  <FaPhoneAlt />
                </div>
                <div>
                  <h4>Give us a Call</h4>
                  <p>+977-9704271752</p>
                </div>
              </div>
              <div className="contact-page__info-card">
                <div className="contact-page__info-icon">
                  {" "}
                  <FaMapMarkerAlt />
                </div>
                <div>
                  <h4>Find us Here</h4>
                  <p>Ekantakuna Road, Lalitpur</p>
                </div>
              </div>
            </div>

            <div className="contact-page__form-box">
              <h3>Leave us a Message</h3>
              <form onSubmit={handleSubmit} noValidate>
                {FORM_FIELDS.map((field) => {
                  const inputId = `contact-${field.name}`;
                  const errorId = `${inputId}-error`;
                  const errorMessage = errors[field.name];
                  const commonProps = {
                    id: inputId,
                    name: field.name,
                    value: formData[field.name] ?? "",
                    onChange: handleChange,
                    onBlur: handleBlur,
                    disabled: isSending,
                    required: true,
                    "aria-invalid": Boolean(errorMessage),
                    "aria-describedby": errorMessage ? errorId : undefined,
                    style: errorMessage ? { borderColor: "#ff6b6b" } : undefined,
                  };

                  return (
                    <div className="form-group" key={field.name}>
                      <label htmlFor={inputId}>{field.label}</label>
                      {field.type === "textarea" ? (
                        <textarea rows={field.rows} {...commonProps} />
                      ) : (
                        <input type={field.type} {...commonProps} />
                      )}
                      {errorMessage && (
                        <span id={errorId} style={ERROR_TEXT_STYLE}>
                          {errorMessage}
                        </span>
                      )}
                    </div>
                  );
                })}

                {submitStatus && (
                  <div
                    role="alert"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                      padding: "12px 14px",
                      borderRadius: "8px",
                      fontSize: "14px",
                      fontWeight: 500,
                      background:
                        submitStatus.type === "success"
                          ? "rgba(0, 180, 216, 0.12)"
                          : "rgba(255, 107, 107, 0.12)",
                      border:
                        submitStatus.type === "success"
                          ? "1px solid rgba(0, 180, 216, 0.45)"
                          : "1px solid rgba(255, 107, 107, 0.45)",
                      color:
                        submitStatus.type === "success" ? "#90E0EF" : "#ff8787",
                    }}
                  >
                    <span>{submitStatus.text}</span>
                    <button
                      type="button"
                      aria-label="Dismiss notification"
                      onClick={() => setSubmitStatus(null)}
                      style={{
                        background: "transparent",
                        border: "none",
                        color: "inherit",
                        fontSize: "18px",
                        lineHeight: 1,
                        cursor: "pointer",
                        padding: 0,
                      }}
                    >
                      &times;
                    </button>
                  </div>
                )}

                <button
                  className="contact-page__send-btn"
                  type="submit"
                  disabled={isSending}
                  style={
                    isSending ? { opacity: 0.7, cursor: "not-allowed" } : undefined
                  }
                >
                  {isSending ? "Sending..." : "Send Message"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
