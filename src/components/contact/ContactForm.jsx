import { useFormik } from 'formik'
import * as Yup from 'yup';

const ContactForm = () => {

  const validationSchema = Yup.object({
          fname:Yup
                .string()
                .required("Full Name is Required")
                .matches(/^[A-Za-z]{3,12}$/,"Full Name cant allow numbers or Spaces min 3 to max 12 chars long"),
          email:Yup
                  .string()
                  .required("Email is Required")
                  .email("Invalid email address !!"),
          subject: Yup
                  .string()
                  .required("Subject is Required")
                  .matches(/^[a-zA-Z0-9][a-zA-Z0-9\s, .!?'-]{2,99}$/, "Invalid format! Start with a letter/number, use standard punctuation, and keep it between 3-100 characters."),        
          message: Yup
                  .string()
                  .required("Message is Required")
                  .min(10, "Message must be at least 10 characters")
                  .max(500, "Message cannot exceed 500 characters"),        

    });
  const formik=  useFormik({
            initialValues:{
                fname:'',
                email:'',
                subject:'',
                message:'',
            },
           validationSchema,
           onSubmit: (values) => {
           console.log(values);
           },
        })

  return (
    <>
      
      <form noValidate onSubmit={formik.handleSubmit} onReset={formik.handleReset}>

         <div className='row form-wrap'>
          <div className='col-lg-6 col-md-12 col-sm-12'>
            <div className='col-form-wrap'>
               Full Name <input type="text" name='fname' className="form-control"onChange={formik.handleChange} value={formik.values.fname} placeholder='Name' required />
               {formik.errors?.fname && (<div className='text-danger'>{formik.errors?.fname}</div>)}
            </div>
          </div>
          <div className='col-lg-6 col-md-12 col-sm-12'>
            <div className='col-form-wrap'>
              Email <input type="email" name='email' className="form-control" onChange={formik.handleChange} value={formik.values.email} placeholder='Email' required />
              {formik.errors?.email && (<div className='text-danger'>{formik.errors?.email}</div>)}
            </div>
          </div>
          <div className='col-lg-12 col-md-12 col-sm-12'>
            <div className='col-form-wrap'>
              Subject <input type="text" name='subject' className="form-control" onChange={formik.handleChange} value={formik.values.subject} placeholder='Subject' required />
              {formik.errors?.subject && (<div className='text-danger'>{formik.errors?.subject}</div>)}
            </div>
          </div>
          <div className='col-lg-12 col-md-12 col-sm-12'>
            <div className='col-form-wrap'>
              Message <textarea name='message' className="form-control" onChange={formik.handleChange} value={formik.values.message} placeholder='Message...' required />
              {formik.errors?.message && (<div className='text-danger'>{formik.errors?.message}</div>)}
            </div>
          </div>
         </div>

         <div className='form-button'>
            <button type="submit" className="btn-x">Submit</button>
            <button type="reset" className="btn-x">Reset</button>
         </div>

        </form>

    </>
  )
}

export default ContactForm
