import { useFormik } from "formik";
import * as yup from "yup";
import axiosInstance from "../api/axiosInstance";
import { Link, useNavigate } from "react-router-dom";
import './Signup.css'
interface loginResponse {
  message: string;
  data: {
    _id: string;
    name: string;
    email: string;
    password: string;
  };
}

const Login = () => {

  const navigate = useNavigate(); // ✔ hook inside component

  const formik = useFormik({
    initialValues:{
      email:"",
      password:""
    },

    validationSchema : yup.object({
      email:yup.string().min(5,"email should be min 5 character long").required(),
      password:yup.string().min(5,"password should be min 5 character long").required()
    }),

    onSubmit: async(values)=>{
      try{
          const res = await axiosInstance.post<loginResponse>('/api/login',values);
          alert(res.data.message);

          if(res.data){
            navigate('/dashboard');
          }

      } catch(err){
        console.log(err);
      }
    }
  })

  return (
    <div className="body">
    <form onSubmit={formik.handleSubmit} className="auth-container">
      <h1>Login Form</h1>

      <input 
        type="email" 
        name="email" 
        placeholder="Enter your email" 
        value={formik.values.email} 
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
      />{formik.errors.email && formik.touched.email && (
        <p className="error-text">{formik.errors.email}</p>
      )}
      <br/>

      <input 
        type="password" 
        name="password" 
        placeholder="Enter your Password" 
        value={formik.values.password} 
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
      />{formik.errors.password && formik.touched.password && (
        <p className="error-text">{formik.errors.password}</p>
      )}
      <br/>

      <button type="submit">Submit</button>
      <div className="switch-link">
        <Link to="/">Go to Signup</Link>
      </div>
    </form>
    </div>
  )
}

export default Login;
