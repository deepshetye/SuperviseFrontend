import * as yup from 'yup';

export const signUpSchema = yup.object({
  full_name: yup.string().max(45, 'Full name must be at most 45 characters').required('Full name is a required field'),
  company_name: yup.string().required('Company Name is a required field'),
  email: yup.string().email('Email must be a valid email').required('Email is a required field'),
  phone_number: yup.string().max(20, 'Phone number must be at most 45 characters').required('Phone number is a required field'),
  password: yup.string().required('Password is a required field.').min(4, 'Password must be minimum of 6 character'),
  company_size: yup.object().required('Number of Employees is a required field'),
  company_website: yup.string()
    .matches(
      /((https?):\/\/)?(www.)?[a-z0-9]+(\.[a-z]{2,}){1,3}(#?\/?[a-zA-Z0-9#]+)*\/?(\?[a-zA-Z0-9-_]+=[a-zA-Z0-9-%]+&?)?$/,
      'Enter correct url!',
    )
    .required('Please enter website'),
}).required();