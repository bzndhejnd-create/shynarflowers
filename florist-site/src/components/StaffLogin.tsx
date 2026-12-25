import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, MapPin, ShieldCheck, ArrowRight, Delete } from 'lucide-react';
import { SEMEY_BRANCHES, StaffSession } from '../types';
import { verifyPosPin } from '../services/pinSecurity';

interface StaffLoginProps {
  onLogin: (session: StaffSession) => void;
}

const LAST_BRANCH_KEY = 'shynar_pos_last_branch_v1';

export const StaffLogin: React.FC<StaffLoginProps> = ({ onLogin }) => {
  const [branch, setBranch] = useState<string>(() => {
    try {
      return localStorage.getItem(LAST_BRANCH_KEY) || SEMEY_BRANCHES[0].address;
    } catch {
      return SEMEY_BRANCHES[0].address;
    }
  });
  const [pin, setPin] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [verifying, setVerifying] = useState(false);
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [lockoutSeconds, setLockoutSeconds] = useState(0);

  useEffect(() => {
    if (lockoutSeconds <= 0) return;
    const timer = window.setInterval(() => {
      setLockoutSeconds((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [lockoutSeconds]);

  const handleDigit = (digit: string) => {
    if (lockoutSeconds > 0 || verifying) return;
    if (pin.length < 6) {
      setPin((prev) => prev + digit);
      setError('');
    }
  };

  const handleBackspace = () => {
    if (lockoutSeconds > 0 || verifying) return;
    setPin((prev) => prev.slice(0, -1));
    setError('');
  };

  const handleClear = () => {
    if (lockoutSeconds > 0 || verifying) return;
    setPin('');
    setError('');
  };

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (lockoutSeconds > 0 || verifying) return;
    if (pin.trim().length < 4) {
      setError('Введите PIN-код салона (минимум 4 цифры)');
      return;
    }

    setVerifying(true);
    setError('');
    const ok = await verifyPosPin(branch, pin);
    setVerifying(false);

    if (!ok) {
      const nextFails = failedAttempts + 1;
      setPin('');
      if (nextFails >= 5) {
        setFailedAttempts(0);
        setLockoutSeconds(15);
        setError('Превышено число попыток. Вход заблокирован на 15 сек.');
      } else {
        setFailedAttempts(nextFails);
        setError('Неверный PIN-код для выбранного салона');
      }
      return;
    }

    try {
      localStorage.setItem(LAST_BRANCH_KEY, branch);
    } catch {
      // Ignore
    }

    const foundBranch = SEMEY_BRANCHES.find((b) => b.address === branch);
    const registerTitle =
      branch === 'ALL'
        ? 'Управляющий сети (Все 3 салона)'
        : `${foundBranch?.registerCode ?? 'Салон'} • ${branch}`;

    onLogin({
      role: branch === 'ALL' ? 'manager' : 'florist',
      branch,
      registerTitle,
      loginAt: new Date().toISOString(),
    });
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === 'SELECT' ||
        document.activeElement?.tagName === 'INPUT'
      ) {
        return;
      }
      if (/^[0-9]$/.test(e.key)) {
        handleDigit(e.key);
      } else if (e.key === 'Backspace') {
        handleBackspace();
      } else if (e.key === 'Enter' && pin.length >= 4) {
        handleSubmit();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <div className="min-h-screen bg-[#160D0E] text-white flex items-center justify-center p-4 relative overflow-hidden select-none">
      <div className="pointer-events-none absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[#9B1115]/35 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-[#F2C98A]/10 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.35 }}
        className="w-full max-w-md bg-[#221416] border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl relative z-10"
      >
        {/* Brand Header */}
        <div className="flex flex-col items-center text-center space-y-2.5 mb-6">
          <div className="w-15 h-15 rounded-2xl bg-[#9B1115] overflow-hidden border border-[#F2C98A]/40 shadow-lg">
            <img
              src="/images/shynar-logo.png"
              alt="SHYNAR FLOWERS"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#9B1115]/40 border border-[#F2C98A]/30 text-[#F2C98A] text-[11px] font-extrabold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5" />
              Терминал салона 24/7
            </span>
            <h1 className="font-editorial text-2xl sm:text-3xl font-bold mt-2 tracking-wider uppercase">
              SHYNAR FLORIST POS
            </h1>
            <p className="text-xs text-white/55 mt-0.5">
              Выберите ваш салон и введите индивидуальный PIN-код смены
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Salon Selector */}
          <div>
            <label
              htmlFor="login-branch"
              className="block text-[11px] font-extrabold uppercase tracking-wider text-white/60 mb-1.5"
            >
              Цветочный салон / Филиал
            </label>
            <div className="relative">
              <MapPin className="w-4 h-4 text-[#F2C98A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                id="login-branch"
                value={branch}
                onChange={(e) => {
                  setBranch(e.target.value);
                  setPin('');
                  setError('');
                }}
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#160D0E] border border-white/15 text-xs sm:text-sm font-bold text-white focus:outline-none focus:border-[#F2C98A] cursor-pointer"
              >
                {SEMEY_BRANCHES.map((b) => (
                  <option key={b.id} value={b.address}>
                    {b.registerCode} — {b.address}
                  </option>
                ))}
                <option value="ALL">Управляющий сети (Все 3 салона)</option>
              </select>
            </div>
          </div>

          {/* PIN Input */}
          <div>
            <label
              htmlFor="login-pin"
              className="block text-[11px] font-extrabold uppercase tracking-wider text-white/60 mb-1.5"
            >
              Индивидуальный PIN-код
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#F2C98A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="login-pin"
                type="password"
                inputMode="numeric"
                autoComplete="off"
                maxLength={6}
                disabled={lockoutSeconds > 0 || verifying}
                value={pin}
                onChange={(e) => {
                  const clean = e.target.value.replace(/\D/g, '').slice(0, 6);
                  setPin(clean);
                  setError('');
                }}
                placeholder="••••"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#160D0E] border border-white/15 text-center text-xl font-extrabold tracking-[0.5em] text-white placeholder:text-white/25 focus:outline-none focus:border-[#F2C98A] disabled:opacity-50"
              />
            </div>

            {lockoutSeconds > 0 ? (
              <p className="text-xs text-amber-400 font-semibold mt-2 text-center">
                Повторная попытка через {lockoutSeconds} сек.
              </p>
            ) : error ? (
              <p className="text-xs text-red-400 font-semibold mt-2 text-center">
                {error}
              </p>
            ) : null}
          </div>

          {/* Touchscreen Numeric Keypad */}
          <div className="grid grid-cols-3 gap-2 pt-1">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
              <button
                key={digit}
                type="button"
                disabled={lockoutSeconds > 0 || verifying}
                onClick={() => handleDigit(digit)}
                className="h-12 rounded-xl bg-[#160D0E] hover:bg-white/10 active:bg-[#9B1115] border border-white/10 text-lg font-extrabold text-white transition-colors cursor-pointer disabled:opacity-40"
              >
                {digit}
              </button>
            ))}
            <button
              type="button"
              disabled={lockoutSeconds > 0 || verifying}
              onClick={handleClear}
              className="h-12 rounded-xl bg-[#160D0E] hover:bg-white/10 border border-white/10 text-xs font-extrabold uppercase text-white/60 hover:text-white transition-colors cursor-pointer disabled:opacity-40"
            >
              Сброс
            </button>
            <button
              type="button"
              disabled={lockoutSeconds > 0 || verifying}
              onClick={() => handleDigit('0')}
              className="h-12 rounded-xl bg-[#160D0E] hover:bg-white/10 active:bg-[#9B1115] border border-white/10 text-lg font-extrabold text-white transition-colors cursor-pointer disabled:opacity-40"
            >
              0
            </button>
            <button
              type="button"
              disabled={lockoutSeconds > 0 || verifying}
              onClick={handleBackspace}
              aria-label="Удалить цифру"
              className="h-12 rounded-xl bg-[#160D0E] hover:bg-white/10 border border-white/10 flex items-center justify-center text-white/75 hover:text-white transition-colors cursor-pointer disabled:opacity-40"
            >
              <Delete className="w-5 h-5" />
            </button>
          </div>

          <motion.button
            whileTap={{ scale: 0.98 }}
            disabled={lockoutSeconds > 0 || verifying || pin.length < 4}
            type="submit"
            className="w-full py-3.5 rounded-xl bg-[#F2C98A] hover:bg-[#e8bc74] text-[#1C1415] text-sm font-extrabold transition-colors flex items-center justify-center gap-2 shadow-lg cursor-pointer disabled:opacity-45"
          >
            {verifying ? 'Проверка доступа...' : 'Открыть смену флориста'}
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
};
