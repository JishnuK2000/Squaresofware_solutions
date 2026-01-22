import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

interface ContactFormValues {
  fullName: string;
  email: string;
  message: string;
}

export default function CTA() {
  const initialValues: ContactFormValues = {
    fullName: "",
    email: "",
    message: "",
  };

  const validationSchema = Yup.object({
    fullName: Yup.string().required("Full name is required"),
    email: Yup.string()
      .email("Enter a valid email address")
      .required("Email address is required"),
    message: Yup.string().required("Message is required"),
  });

  const buildEmailBody = (values: ContactFormValues): string => {
    return `
Name: ${values.fullName}
Email: ${values.email}

Message:
${values.message}
    `;
  };

  const handleSubmit = (values: ContactFormValues): void => {
    const subject = encodeURIComponent(
      `New Services Request – ${values.fullName}`
    );
    const body = encodeURIComponent(buildEmailBody(values));

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=Info@squaresoftwaresolutions.com&su=${subject}&body=${body}`;

    window.open(gmailUrl, "_blank");
  };

  return (
    <section className="py-24 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl text-blue-100">
            Tell us about your needs and our experts will get back to you
          </p>
        </div>

        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl p-8 md:p-12 text-gray-800">
          <Formik<ContactFormValues>
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            <Form className="space-y-6">

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Full Name
                </label>
                <Field
                  name="fullName"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-600"
                />
                <ErrorMessage
                  name="fullName"
                  component="p"
                  className="text-red-600 text-sm mt-1"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Email Address
                </label>
                <Field
                  name="email"
                  type="email"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-600"
                />
                <ErrorMessage
                  name="email"
                  component="p"
                  className="text-red-600 text-sm mt-1"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Message
                </label>
                <Field
                  as="textarea"
                  name="message"
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-600 resize-none"
                />
                <ErrorMessage
                  name="message"
                  component="p"
                  className="text-red-600 text-sm mt-1"
                />
              </div>

              <div className="text-center pt-4">
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-10 py-4 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-transform hover:scale-105"
                >
                  Send Message
                </button>
              </div>

            </Form>
          </Formik>
        </div>
      </div>
    </section>
  );
}
