import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { registerApi } from '../../api/auth';
import { useAuthStore } from '../../store/authStore';

const schema = z.object({
  firstName:   z.string().min(1, 'Required'),
  lastName:    z.string().min(1, 'Required'),
  email:       z.string().email('Valid email required'),
  password:    z.string().min(8, 'Minimum 8 characters'),
  confirm:     z.string(),
  phoneNumber: z.string().optional(),
  address:     z.string().optional(),
  agreeTerms:  z.literal(true, { errorMap: () => ({ message: 'You must agree to terms' }) }),
}).refine(d => d.password === d.confirm, {
  message: 'Passwords do not match', path: ['confirm'],
});
type Form = z.infer<typeof schema>;

export default function RegisterPage() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<Form>({
    resolver: zodResolver(schema),
  });
  const setAuth  = useAuthStore(s => s.setAuth);
  const navigate = useNavigate();

  const onSubmit = async (data: Form) => {
    try {
      const res = await registerApi({
        firstName: data.firstName, lastName: data.lastName,
        email: data.email, password: data.password,
        phoneNumber: data.phoneNumber, address: data.address,
      });
      setAuth(res.data.token, res.data.email, res.data.role, res.data.fullName);
      navigate('/');
    } catch {
      toast.error('Registration failed. Email may already be in use.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-brand-700 to-blue-900 p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-8">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-brand-700">💳 My Padala</h1>
          <p className="text-gray-500 mt-2">Open your credit card account</p>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            {(['firstName','lastName'] as const).map(f => (
              <div key={f}>
                <label className="label">{f === 'firstName' ? 'First Name' : 'Last Name'}</label>
                <input {...register(f)} className="input-field" />
                {errors[f] && <p className="text-red-500 text-xs mt-1">{errors[f]?.message}</p>}
              </div>
            ))}
          </div>
          <div>
            <label className="label">Email Address</label>
            <input {...register('email')} type="email" className="input-field" />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
          </div>
          <div>
            <label className="label">Phone Number (optional)</label>
            <input {...register('phoneNumber')} type="tel" className="input-field" />
          </div>
          <div>
            <label className="label">Address (optional)</label>
            <input {...register('address')} className="input-field" />
          </div>
          <div>
            <label className="label">Password</label>
            <input {...register('password')} type="password" className="input-field" />
            {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
          </div>
          <div>
            <label className="label">Confirm Password</label>
            <input {...register('confirm')} type="password" className="input-field" />
            {errors.confirm && <p className="text-red-500 text-xs mt-1">{errors.confirm.message}</p>}
          </div>
          <div className="flex items-start gap-2">
            <input {...register('agreeTerms')} type="checkbox" id="terms" className="mt-1" />
            <label htmlFor="terms" className="text-sm text-gray-600">
              I agree to the{' '}
              <Link to="/compliance" className="text-brand-500 hover:underline">
                Terms, Disclosures & Federal Regulations
              </Link>
              {' '}(Truth in Lending Act / Regulation Z, FCRA, ECOA)
            </label>
          </div>
          {errors.agreeTerms && <p className="text-red-500 text-xs">{errors.agreeTerms.message}</p>}
          <button type="submit" disabled={isSubmitting} className="btn-primary w-full">
            {isSubmitting ? 'Submitting…' : 'Apply for Card'}
          </button>
        </form>
        <p className="text-center text-sm text-gray-500 mt-4">
          Already a member? <Link to="/login" className="text-brand-500 hover:underline">Sign In</Link>
        </p>
      </div>
    </div>
  );
}
