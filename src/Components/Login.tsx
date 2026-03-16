import axios from "axios";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { useNavigate } from "react-router-dom";
import * as Yup from "yup";
import { toast } from "react-toastify";

const Login = () => {
  const LOGIN_API_URL = "http://localhost:5020/api/User/login";
  const navigate = useNavigate();

  const initialValues = { email: "", password: "" };

  const validationSchema = Yup.object({
    email: Yup.string()
      .email("Invalid email format")
      .required("Email is required")
      .min(6, "Minimum six characters"),
    password: Yup.string().required("Password is required"),
  });

  const onSubmitData = async (values, actions) => {
    try {
      const res = await axios.post(LOGIN_API_URL, values);

      sessionStorage.setItem("token", res.data.token);
      sessionStorage.setItem("role", res.data.role);
      sessionStorage.setItem("id", res.data.id);
      sessionStorage.setItem("email", res.data.email);

      actions.resetForm();
      toast.success("Login successful!");
      navigate("/user-management");
    } catch (error) {
      console.error("Login failed:", error);
      toast.error("Invalid email or password");
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card shadow-lg p-4" style={{ width: "400px" }}>
        
        <h3 className="text-center mb-4 text-primary">
          Loan Management System
        </h3>

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={onSubmitData}
        >
          {({ isSubmitting }) => (
            <Form>

              {/* Email */}
              <div className="mb-3">
                <label className="form-label">Email</label>
                <Field
                  type="email"
                  name="email"
                  className="form-control"
                  placeholder="Enter your email"
                />
                <ErrorMessage
                  name="email"
                  component="div"
                  className="text-danger small"
                />
              </div>

              {/* Password */}
              <div className="mb-3">
                <label className="form-label">Password</label>
                <Field
                  type="password"
                  name="password"
                  className="form-control"
                  placeholder="Enter your password"
                />
                <ErrorMessage
                  name="password"
                  component="div"
                  className="text-danger small"
                />
              </div>

              {/* Button */}
              <button
                type="submit"
                className="btn btn-primary w-100"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Logging in..." : "Login"}
              </button>

            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default Login;
