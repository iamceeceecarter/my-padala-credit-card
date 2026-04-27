import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { loginApi } from '../../api/auth';
import { useAuthStore } from '../../store/authStore';

const schema = z.object({
  email:    z.string().email('Valid email required'),
  password: z.string().min(8, 'Min 8 characters'),
});
type Form = z.infer<typeof schema>;

export default function LoginPage() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<Form>({
    resolver: zodResolver(schema),
  });
  const setAuth  = useAuthStore(s => s.setAuth);
  const navigate = useNavigate();

  const onSubmit = async (data: Form) => {
    try {
      const res = await loginApi(data.email, data.password);
      setAuth(res.data.token, res.data.email, res.data.role, res.data.fullName);
      navigate('/');
    } catch {
      toast.error('Invalid email or password.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-brand-700 to-blue-900 p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-brand-700">💳 My Padala</h1>
          <p className="text-gray-500 mt-2">Sign in to your account</p>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="label">Email Address</label>
            <input {...register('email')} type="email" className="input-field"
              placeholder="member@mypadala.com" />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
          </div>
          <div>
            <label className="label">Password</label>
            <input {...register('password')} type="password" className="input-field"
              placeholder="••••••••" />
            {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
          </div>
          <button type="submit" disabled={isSubmitting} className="btn-primary w-full mt-2">
            {isSubmitting ? 'Signing in…' : 'Sign In'}
          </button>
        </form>
        <p className="text-center text-sm text-gray-500 mt-6">
          Not a member?{' '}
          <Link to="/register" className="text-brand-500 font-medium hover:underline">Apply Now</Link>
        </p>
        <p className="text-center text-xs text-gray-400 mt-4">
          NCUA Insured | Equal Housing Lender
        </p>
      </div>
    </div>
  );
}
