import { useEffect, useState } from "react";
import axios from "axios";
import Modal from "react-modal";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

Modal.setAppElement("#root");

// 🔹 API URL
const API_URL = "http://localhost:5020/api/User";
const LOAN_API_URL = "http://localhost:5020/api/Loan";

// 🔹 Type Definition
interface User {
  id: number;
  username: string;
  email: string;
  password: string;
  place: string;
}

const UserManagement: React.FC = () => {
  const role = sessionStorage.getItem("role");
  const userId = sessionStorage.getItem("id");
  const navigate = useNavigate();

  const [users, setUsers] = useState<User[]>([]);
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [loanModalOpen, setLoanModalOpen] = useState<boolean>(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  const [formData, setFormData] = useState<User>({
    id: 0,
    username: "",
    email: "",
    password: "",
    place: "",
  });

  // 🔹 Fetch users
  const fetchUsers = async () => {
    try {
      const res = await axios.get<User[]>(API_URL);
      setUsers(res.data);
    } catch {
      toast.error("Failed to fetch users");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // 🔹 Handle input change
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // 🔹 Add
  const openAdd = () => {
    setEditingUser(null);
    setFormData({
      id: 0,
      username: "",
      email: "",
      password: "",
      place: "",
    });
    setModalOpen(true);
  };

  // 🔹 Edit
  const openEdit = (user: User) => {
    setEditingUser(user);
    setFormData(user);
    setModalOpen(true);
  };

  // 🔹 Save
  const handleSubmit = async () => {
    try {
      if (editingUser) {
        await axios.put(`${API_URL}/${editingUser.id}`, formData);
        toast.success("User Updated");
      } else {
        await axios.post(API_URL, formData);
        toast.success("User Added");
      }

      setModalOpen(false);
      fetchUsers();
    } catch {
      toast.error("Operation failed");
    }
  };

  // 🔹 Delete
  const deleteUser = async (id: number) => {
    if (!window.confirm("Delete user?")) return;

    try {
      await axios.delete(`${API_URL}/${id}`);
      toast.success("User Deleted");
      fetchUsers();
    } catch {
      toast.error("Delete failed");
    }
  };

  const loanInitialValues = {
    amount: "",
    dueDate: "",
    purpose: "",
    userId: userId ? parseInt(userId) : 0,
  };

  const loanValidationSchema = Yup.object({
    amount: Yup.number()
      .required("Amount is required")
      .positive("Amount must be positive"),
    dueDate: Yup.date()
      .required("Due date is required")
      .min(new Date(), "Due date must be in the future"),
    purpose: Yup.string().required("Purpose is required"),
  });

  const handleLoanSubmit = async (values: any, { setSubmitting }: any) => {
   navigate("/")
  };

  return (
    <div className="container mt-4">

      <div className="d-flex justify-content-between mb-3">
        <h3>User Management</h3>

        <div>
          <button className="btn btn-info me-2" onClick={() => setLoanModalOpen(true)}>
            Apply for Loan
          </button>
          {role === "Admin" && (
            <button className="btn btn-primary" onClick={openAdd}>
              Add User
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <table className="table table-bordered table-striped">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Username</th>
            <th>Email</th>
            <th>Place</th>
            {role === "Admin" && <th>Actions</th>}
          </tr>
        </thead>

        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.username}</td>
              <td>{u.email}</td>
              <td>{u.place}</td>

              {role === "Admin" && (
                <td>
                  <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() => openEdit(u)}
                  >
                    Edit
                  </button>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => deleteUser(u.id)}
                  >
                    Delete
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>

      {/* Modal */}
      <Modal
        isOpen={modalOpen}
        onRequestClose={() => setModalOpen(false)}
        style={{
          content: { width: "400px", margin: "auto" },
        }}
      >
        <h4>{editingUser ? "Edit User" : "Add User"}</h4>

        <input
          className="form-control mb-2"
          name="username"
          value={formData.username}
          onChange={handleChange}
          placeholder="Username"
        />

        <input
          className="form-control mb-2"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Email"
        />

        <input
          className="form-control mb-2"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Password"
        />

        <input
          className="form-control mb-3"
          name="place"
          value={formData.place}
          onChange={handleChange}
          placeholder="Place"
        />

        <button className="btn btn-success me-2" onClick={handleSubmit}>
          Save
        </button>

        <button
          className="btn btn-secondary"
          onClick={() => setModalOpen(false)}
        >
          Cancel
        </button>
      </Modal>

      {/* Loan Application Modal */}
      <Modal
        isOpen={loanModalOpen}
        onRequestClose={() => setLoanModalOpen(false)}
        style={{
          content: {
            width: "500px",
            margin: "auto",
            height: "fit-content",
            padding: "2rem",
            borderRadius: "8px",
            boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
          },
        }}
      >
        <h3 className="text-center mb-4">Apply for a Loan</h3>
        <Formik
          initialValues={loanInitialValues}
          validationSchema={loanValidationSchema}
          onSubmit={handleLoanSubmit}
          enableReinitialize
        >
          {({ isSubmitting }) => (
            <Form>
              <div className="mb-3">
                <label className="form-label">Loan Amount</label>
                <Field
                  type="number"
                  name="amount"
                  className="form-control"
                  placeholder="Enter amount"
                />
                <ErrorMessage
                  name="amount"
                  component="div"
                  className="text-danger small"
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Due Date</label>
                <Field type="date" name="dueDate" className="form-control" />
                <ErrorMessage
                  name="dueDate"
                  component="div"
                  className="text-danger small"
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Purpose</label>
                <Field
                  as="textarea"
                  name="purpose"
                  className="form-control"
                  placeholder="Purpose of loan"
                />
                <ErrorMessage
                  name="purpose"
                  component="div"
                  className="text-danger small"
                />
              </div>

              <button
                type="submit"
                className="btn btn-success w-100"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Submitting..." : "Submit"}
              </button>
              <button
                type="button"
                className="btn btn-secondary w-100 mt-2"
                onClick={() => setLoanModalOpen(false)}
              >
                Cancel
              </button>
            </Form>
          )}
        </Formik>
      </Modal>
    </div>
  );
};

export default UserManagement;
