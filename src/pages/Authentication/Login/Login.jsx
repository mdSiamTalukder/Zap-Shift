import React from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router';
import SocialLogin from '../SocialLogin/SocialLogin';



const Login = () => {

    const { register, handleSubmit, formState: { errors } } = useForm();

    const onSubmit = data => {
        console.log(data)
    }

    return (
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
            <div className="card-body">
                <h1 className="text-5xl font-bold">Welcome Back</h1>
                <form onSubmit={handleSubmit(onSubmit)} className="fieldset">

                    {/* email */}
                    <label className="label">Email</label>
                    <input type="email" {...register('email')} className="input" placeholder="Email" />

                    {/* password */}
                    <label className="label">Password</label>
                    <input type="password"
                        {...register('password',
                            { required: true, minLength: 6 })}
                        className="input" placeholder="Password" />
                        {
                            errors.password?.type=== 'required' && <p className='text-red-600'>Password is required</p>
                        }
                        {
                            errors.password?.type === 'minLength' && <p className='text-lg	 text-red-500'>Password Must be 6 characters or longer</p>
                        }

                    <div><a className="link link-hover">Forgot password?</a></div>

                    <button className="btn btn-primary text-black mt-4">Login</button>

                     <p><small className='text-base gap-4'>New to this website? <Link className='text-xl text-blue-600 btn btn-link' to="/register">Register</Link></small></p>
                </form>
                <SocialLogin></SocialLogin>
            </div>
        </div>
    );
};

export default Login;