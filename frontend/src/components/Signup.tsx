import { useFormik } from "formik";
import * as yup from "yup";
import axiosInstance from "../api/axiosInstance";
import { Link } from "react-router";
import './Signup.css'
interface SignupResponse {
  message: string;
  name:string
  data: {
    _id: string;
    name: string;
    email: string;
    password: string;
  };
}

const Signup = () => {
  
  const formik = useFormik({
    initialValues:{
      name:"",
      email:"",
      password:""
    },

    validationSchema : yup.object({
      name:yup.string().min(5,"name should be min 5 character long").required(),
      email:yup.string().min(5,"email should be min 5 character long").required(),
      password:yup.string().min(5,"password should be min 5 character long").required()
    }),

    onSubmit: async (values) => {
  try {
    const res = await axiosInstance.post<SignupResponse>("/api/signup", values);
    alert(res.data.message);
    console.log(res.data.data.name);
    console.log(res.data.data.email);
    console.log(res.data.data.password);

  } catch (error) {
    alert("Signup failed");
  }
}

  })

  return (
    <div className="body">
    <form onSubmit={formik.handleSubmit} className="auth-container">
      <h1>Signup Form</h1>

      <input 
        type="text" 
        name="name" 
        placeholder="Enter your name" 
        value={formik.values.name} 
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
      />
      {formik.errors.name && formik.touched.name && (
        <p className="error-text">{formik.errors.name}</p>
      )}
      <br />

      <input 
        type="email" 
        name="email" 
        placeholder="Enter your email" 
        value={formik.values.email} 
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
      />
      {formik.errors.email && formik.touched.email && (
        <p className="error-text">{formik.errors.email}</p>
      )}
      <br />

      <input 
        type="password" 
        name="password" 
        placeholder="Enter your Password" 
        value={formik.values.password} 
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
      />
      {formik.errors.password && formik.touched.password && (
        <p className="error-text">{formik.errors.password}</p>
      )}
      <br />

      <button type="submit">Submit</button>
      <div className="switch-link">
      <Link to="/login">Go to Login</Link>
      </div>
    </form>
    </div>
  )
}

export default Signup;
