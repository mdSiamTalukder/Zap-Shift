import React from 'react';
import { useForm } from 'react-hook-form';
import useAuth from '../../../../hooks/useAuth';
import { Link } from 'react-router';
import SocialLogin from '../../SocialLogin/SocialLogin';

const Register = () => {

    const { register, handleSubmit, formState: { errors } } = useForm();
    const { createUser } = useAuth()

    const onSubmit = data => {
        console.log(data)
        createUser(data.email, data.password)
        .then(result =>{
            console.log(result)
        })
        .catch(error =>{
            console.log(error)
        })
    }

    return (
        <div className="card-body">
            <h1 className='text-5xl font-bold'>Create an Account</h1>
            <form onSubmit={handleSubmit(onSubmit)} className="fieldset">
                {/* email */}
                <label className="label">Email</label>
                <input type="email"
                    {...register('email', { required: true })}
                    className="input" placeholder="Email" />
                {
                    errors.email?.type === 'required' && <p className='text-red-500'>Email is required</p>
                }
                {/* password */}
                <label className="label">Password</label>
                <input type="password"
                    {...register('password', { required: true, minLength: 6 })}
                    className="input"
                    placeholder="Password" />

                {
                    errors.password?.type === 'required' && <p className='text-red-500'>Password is required</p>
                }
                {
                    errors.password?.type === "minLength" && <p className='text-red-500 text-lg'>Password must be 6 characters or longer </p>
                }

                <div><a className="link link-hover">Forgot password?</a></div>

                <button className="btn btn-primary text-black mt-4">Register</button>
            <p><small className='text-base gap-4'>Already have an account? <Link className='text-xl text-blue-600 btn btn-link' to="/login">Login</Link></small></p>

            </form>
            <SocialLogin></SocialLogin>
        </div>
    );
};

export default Register;