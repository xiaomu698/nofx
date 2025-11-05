import { useState, useEffect } from 'react';
import { Lock } from 'lucide-react';

// 密码验证常量
const ADMIN_PASSWORD = 'admin888';
const PASSWORD_STORAGE_KEY = 'nofx_password_verified';

interface PasswordProtectionProps {
  children: React.ReactNode;
}

export function PasswordProtection({ children }: PasswordProtectionProps) {
  const [passwordVerified, setPasswordVerified] = useState<boolean>(false);
  const [passwordInput, setPasswordInput] = useState<string>('');
  const [passwordError, setPasswordError] = useState<string>('');

  // 检查密码验证状态
  useEffect(() => {
    const verified = localStorage.getItem(PASSWORD_STORAGE_KEY);
    if (verified === 'true') {
      setPasswordVerified(true);
    }
  }, []);

  // 处理密码提交
  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === ADMIN_PASSWORD) {
      setPasswordVerified(true);
      localStorage.setItem(PASSWORD_STORAGE_KEY, 'true');
      setPasswordError('');
      setPasswordInput('');
    } else {
      setPasswordError('密码错误，请重试');
      setPasswordInput('');
    }
  };

  if (!passwordVerified) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: '#0B0E11' }}>
        <div className="w-full max-w-md p-6">
          <div className="rounded-lg p-8" style={{ background: '#1E2329', border: '1px solid #2B3139' }}>
            <div className="w-16 h-16 mx-auto mb-6 rounded-full flex items-center justify-center" style={{ background: 'rgba(240, 185, 11, 0.1)', border: '2px solid rgba(240, 185, 11, 0.3)' }}>
              <Lock className="w-8 h-8" style={{ color: '#F0B90B' }} />
            </div>
            <h1 className="text-2xl font-bold mb-2 text-center" style={{ color: '#EAECEF' }}>
              管理员验证
            </h1>
            <p className="text-sm mb-6 text-center" style={{ color: '#848E9C' }}>
              此页面需要管理员权限，请输入密码
            </p>
            <form onSubmit={handlePasswordSubmit} className="space-y-4">
              <div>
                <input
                  type="password"
                  value={passwordInput}
                  onChange={(e) => {
                    setPasswordInput(e.target.value);
                    setPasswordError('');
                  }}
                  placeholder="请输入密码"
                  className="w-full px-4 py-3 rounded text-center text-lg tracking-widest"
                  style={{ background: '#0B0E11', border: '1px solid #2B3139', color: '#EAECEF' }}
                  autoFocus
                />
                {passwordError && (
                  <div className="mt-2 text-sm text-center" style={{ color: '#F6465D' }}>
                    {passwordError}
                  </div>
                )}
              </div>
              <button
                type="submit"
                className="w-full px-4 py-3 rounded text-sm font-semibold transition-all hover:scale-105"
                style={{ background: '#F0B90B', color: '#000' }}
              >
                确认
              </button>
            </form>
            <div className="mt-4 text-xs text-center" style={{ color: '#848E9C' }}>
              💡 提示：密码存储在浏览器中，清除缓存后需要重新输入
            </div>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}

// 导出验证状态检查函数
export function isPasswordVerified(): boolean {
  return localStorage.getItem(PASSWORD_STORAGE_KEY) === 'true';
}

// 导出清除验证状态函数
export function clearPasswordVerification(): void {
  localStorage.removeItem(PASSWORD_STORAGE_KEY);
}
