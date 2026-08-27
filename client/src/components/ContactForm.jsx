import { AlertCircle, Check, Loader2, Send } from "lucide-react";
import { useCallback, useState } from "react";

const INITIAL_VALUES = {
  name: "",
  email: "",
  phone: "",
  message: "",
};

const INITIAL_TOUCHED = {
  name: false,
  email: false,
  phone: false,
  message: false,
};

export default function ContactForm({ status = "idle", onSubmit }) {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [touched, setTouched] = useState(INITIAL_TOUCHED);
  const [formErrors, setFormErrors] = useState({});

  const validateField = useCallback((name, value) => {
    const normalizedValue = value.trim();

    switch (name) {
      case "name":
        return normalizedValue.length < 2
          ? "الاسم مطلوب (حد أدنى حرفين)"
          : "";

      case "email":
        return !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
          normalizedValue
        )
          ? "البريد الإلكتروني غير صحيح"
          : "";

      case "phone":
        return !/^0[0-9]{10}$/.test(
          normalizedValue.replace(/\s/g, "")
        )
          ? "رقم الهاتف غير صحيح (11 رقمًا ويبدأ بـ 0)"
          : "";

      case "message":
        return normalizedValue.length < 10
          ? "الرسالة مطلوبة (حد أدنى 10 أحرف)"
          : "";

      default:
        return "";
    }
  }, []);

  const validateForm = useCallback(() => {
    const errors = {};

    Object.entries(values).forEach(([name, value]) => {
      const error = validateField(name, value);

      if (error) {
        errors[name] = error;
      }
    });

    return errors;
  }, [values, validateField]);

  const handleChange = useCallback(
    (event) => {
      const { name, value } = event.target;

      setValues((previous) => ({
        ...previous,
        [name]: value,
      }));

      if (touched[name]) {
        const error = validateField(name, value);

        setFormErrors((previous) => {
          const next = { ...previous };

          if (error) {
            next[name] = error;
          } else {
            delete next[name];
          }

          return next;
        });
      }
    },
    [touched, validateField]
  );

  const handleBlur = useCallback(
    (event) => {
      const { name, value } = event.target;

      setTouched((previous) => ({
        ...previous,
        [name]: true,
      }));

      const error = validateField(name, value);

      setFormErrors((previous) => {
        const next = { ...previous };

        if (error) {
          next[name] = error;
        } else {
          delete next[name];
        }

        return next;
      });
    },
    [validateField]
  );

  const handleSubmit = useCallback(
    (event) => {
      event.preventDefault();

      const errors = validateForm();

      setTouched({
        name: true,
        email: true,
        phone: true,
        message: true,
      });

      setFormErrors(errors);

      if (Object.keys(errors).length > 0) {
        const firstInvalidField = Object.keys(errors)[0];

        requestAnimationFrame(() => {
          document
            .getElementById(firstInvalidField)
            ?.focus();
        });

        return;
      }

      // تمرير البيانات الأصلية للـ parent بدون تغيير الـ API
      if (typeof onSubmit === "function") {
        onSubmit(event);
      }
    },
    [onSubmit, validateForm]
  );

  const getInputClass = (name, extraClass = "") =>
    `form-input ${extraClass} ${
      touched[name] && formErrors[name] ? "error" : ""
    }`.trim();

  const isLoading = status === "loading";
  const isSuccess = status === "success";

  return (
    <form
      className="contact-form"
      onSubmit={handleSubmit}
      noValidate
    >
      <div className="form-heading">
        <p className="eyebrow">
          <span>DIRECT LINE</span>
          أرسل التفاصيل
        </p>

        <h3>ابدأ من هنا.</h3>

        <p>
          اكتب نبذة قصيرة عن فكرتك وسأعود إليك بخطوة عملية.
        </p>
      </div>

      <div className="form-fields">
        <div className="form-group">
          <label htmlFor="name" className="form-label">
            الاسم <span className="required-star">*</span>
          </label>

          <input
            id="name"
            name="name"
            type="text"
            required
            minLength={2}
            autoComplete="name"
            value={values.name}
            placeholder="اسمك الكريم"
            onBlur={handleBlur}
            onChange={handleChange}
            className={getInputClass("name")}
            aria-invalid={
              touched.name && !!formErrors.name
            }
            aria-describedby={
              formErrors.name ? "name-error" : undefined
            }
          />

          {touched.name && formErrors.name && (
            <span
              id="name-error"
              className="form-field-error"
              role="alert"
            >
              <AlertCircle size={14} aria-hidden="true" />
              {formErrors.name}
            </span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="email" className="form-label">
            البريد الإلكتروني{" "}
            <span className="required-star">*</span>
          </label>

          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={values.email}
            placeholder="name@example.com"
            onBlur={handleBlur}
            onChange={handleChange}
            className={getInputClass("email")}
            aria-invalid={
              touched.email && !!formErrors.email
            }
            aria-describedby={
              formErrors.email ? "email-error" : undefined
            }
          />

          {touched.email && formErrors.email && (
            <span
              id="email-error"
              className="form-field-error"
              role="alert"
            >
              <AlertCircle size={14} aria-hidden="true" />
              {formErrors.email}
            </span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="phone" className="form-label">
            رقم الهاتف{" "}
            <span className="required-star">*</span>
          </label>

          <input
            id="phone"
            name="phone"
            type="tel"
            required
            inputMode="tel"
            autoComplete="tel"
            maxLength={11}
            pattern="^0[0-9]{10}$"
            title="اكتب رقم هاتف مصري من 11 رقمًا يبدأ بـ 0"
            value={values.phone}
            placeholder="01000000000"
            onBlur={handleBlur}
            onChange={handleChange}
            className={getInputClass("phone")}
            aria-invalid={
              touched.phone && !!formErrors.phone
            }
            aria-describedby={
              formErrors.phone ? "phone-error" : undefined
            }
          />

          {touched.phone && formErrors.phone && (
            <span
              id="phone-error"
              className="form-field-error"
              role="alert"
            >
              <AlertCircle size={14} aria-hidden="true" />
              {formErrors.phone}
            </span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="message" className="form-label">
            رسالتك{" "}
            <span className="required-star">*</span>
          </label>

          <textarea
            id="message"
            name="message"
            required
            minLength={10}
            rows={4}
            value={values.message}
            placeholder="ما الذي تريد بناءه؟"
            onBlur={handleBlur}
            onChange={handleChange}
            className={getInputClass(
              "message",
              "form-textarea"
            )}
            aria-invalid={
              touched.message && !!formErrors.message
            }
            aria-describedby={
              formErrors.message
                ? "message-error"
                : undefined
            }
          />

          {touched.message && formErrors.message && (
            <span
              id="message-error"
              className="form-field-error"
              role="alert"
            >
              <AlertCircle size={14} aria-hidden="true" />
              {formErrors.message}
            </span>
          )}
        </div>

        <button
          type="submit"
          className={`send-button ${
            isSuccess ? "sent" : ""
          } ${isLoading ? "loading" : ""}`}
          disabled={isLoading || isSuccess}
          aria-busy={isLoading}
        >
          {isLoading && (
            <>
              <Loader2
                className="spinner"
                size={18}
                aria-hidden="true"
              />
              جارٍ الإرسال…
            </>
          )}

          {isSuccess && (
            <>
              <Check size={18} aria-hidden="true" />
              تم الإرسال
            </>
          )}

          {status === "idle" && (
            <>
              إرسال الرسالة
              <Send size={18} aria-hidden="true" />
            </>
          )}

          {status === "error" && (
            <>
              <AlertCircle
                size={18}
                aria-hidden="true"
              />
              إعادة المحاولة
            </>
          )}
        </button>

        {isSuccess && (
          <div
            className="form-success"
            role="status"
            aria-live="polite"
          >
            <span
              className="form-success-icon"
              aria-hidden="true"
            >
              <Check size={24} />
            </span>

            <span className="form-success-copy">
              <strong>تم الإرسال بنجاح</strong>
              <small>
                وصلت رسالتك إلى البريد، وسأعاود التواصل
                معك قريبًا.
              </small>
            </span>
          </div>
        )}

        {status === "error" && (
          <span
            className="form-error"
            role="alert"
            aria-live="assertive"
          >
            <AlertCircle size={16} aria-hidden="true" />
            تعذر الإرسال الآن. حاول مرة أخرى أو تواصل
            عبر واتساب.
          </span>
        )}
      </div>
    </form>
  );
}