import { useSession, signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';

export function useAuth() {
  const { data: session, status } = useSession();
  const router = useRouter();

  const isAuthenticated = status === 'authenticated';
  const isLoading = status === 'loading';
  const user = session?.user;

  const logout = async () => {
    await signOut({ redirect: false });
    router.push('/');
  };

  const loginRequired = () => {
    if (!isAuthenticated) {
      router.push('/auth/login');
    }
  };

  return {
    user,
    isAuthenticated,
    isLoading,
    logout,
    loginRequired,
    status,
  };
}
