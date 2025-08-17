import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { getUser, addUser, updateUser } from '../api/UserService';
import './UserForm.css';

const UserForm = () => {
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = Boolean(id);

  const validationSchema = Yup.object({
    name: Yup.string().required('Name is required'),
    username: Yup.string().required('Username is required'),
    email: Yup.string().email('Invalid email format').required('Email is required'),
  });

  const formik = useFormik({
    initialValues: {
      name: '',
      username: '',
      email: '',
    },
    validationSchema,
    onSubmit: async (values) => {
      try {
        if (isEditMode) {
          await updateUser(id, values);
        } else {
          await addUser(values);
        }
        navigate('/users');
      } catch (err) {
        setError(`Failed to ${isEditMode ? 'update' : 'add'} user.`);
      }
    },
  });

  useEffect(() => {
    if (isEditMode) {
      const fetchUser = async () => {
        try {
          const response = await getUser(id);
          formik.setValues(response.data);
        } catch (err) {
          setError('Failed to fetch user data.');
        }
      };
      fetchUser();
    }
  }, [id, isEditMode]);

  return (
    <div className="form-container">
      <h2>{isEditMode ? 'Edit User' : 'Add User'}</h2>
      {error && <div className="error-message">{error}</div>}
      <form onSubmit={formik.handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            type="text"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.name}
          />
          {formik.touched.name && formik.errors.name ? (
            <div className="form-error">{formik.errors.name}</div>
          ) : null}
        </div>
        <div className="form-group">
          <label htmlFor="username">Username</label>
          <input
            id="username"
            name="username"
            type="text"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.username}
          />
          {formik.touched.username && formik.errors.username ? (
            <div className="form-error">{formik.errors.username}</div>
          ) : null}
        </div>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.email}
          />
          {formik.touched.email && formik.errors.email ? (
            <div className="form-error">{formik.errors.email}</div>
          ) : null}
        </div>
        <button type="submit" className="submit-btn" disabled={formik.isSubmitting}>
          {formik.isSubmitting ? 'Submitting...' : (isEditMode ? 'Update User' : 'Add User')}
        </button>
      </form>
    </div>
  );
};

export default UserForm;
