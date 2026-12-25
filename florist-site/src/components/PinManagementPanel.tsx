import React, { useEffect, useState } from 'react';
import { KeyRound, CheckCircle2, RotateCcw, ShieldCheck } from 'lucide-react';
import { MANAGER_DEFAULT_PIN, SEMEY_BRANCHES } from '../types';
import {
  PinHashMap,
  fetchCloudPinHashes,
  resetBranchPin,
  updateBranchPin,
} from '../services/pinSecurity';

export const PinManagementPanel: React.FC = () => {
  const [customHashes, setCustomHashes] = useState<PinHashMap>({});
  const [draftPins, setDraftPins] = useState<Record<string, string>>({});
  const [busyKey, setBusyKey] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState<string>('');

  const loadHashes = async () => {
    const map = await fetchCloudPinHashes();
    setCustomHashes(map);
  };

  useEffect(() => {
    loadHashes();
  }, []);

  const handleSavePin = async (branchKey: string, title: string) => {
    const val = (draftPins[branchKey] || '').trim();
    if (!/^\d{4,6}$/.test(val)) {
      setSavedNotice(`Ошибка: PIN для «${title}» должен состоять из 4–6 цифр.`);
      return;
    }

    setBusyKey(branchKey);
    const ok = await updateBranchPin(branchKey, val);
    await loadHashes();
    setBusyKey(null);
    setDraftPins((prev) => ({ ...prev, [branchKey]: '' }));
    setSavedNotice(
      ok
        ? `Новый PIN для «${title}» сохранён в облако и активен на всех устройствах.`
        : 'Не удалось сохранить PIN в облако. Проверьте интернет-соединение.'
    );
  };

  const handleReset = async (branchKey: string, title: string) => {
    setBusyKey(branchKey);
    await resetBranchPin(branchKey);
    await loadHashes();
    setBusyKey(null);
    setSavedNotice(`PIN для «${title}» сброшен на базовый.`);
  };

  const rows = [
    {
      key: 'ALL',
      code: 'Управляющий',
      title: 'Управляющий сети (Все 3 салона)',
      defaultPin: MANAGER_DEFAULT_PIN,
      isManager: true,
    },
    ...SEMEY_BRANCHES.map((b) => ({
      key: b.address,
      code: b.registerCode,
      title: b.address,
      defaultPin: b.defaultPin,
      isManager: false,
    })),
  ];

  return (
    <div className="bg-white rounded-3xl p-6 border border-[#1C1415]/8 shadow-sm space-y-5">
      <div>
        <h3 className="text-lg font-extrabold text-[#1C1415] flex items-center gap-2">
          <KeyRound className="w-5 h-5 text-[#9B1115]" />
          Управление доступами и PIN-кодами салонов
        </h3>
        <p className="text-xs text-[#1C1415]/60 mt-0.5">
          Флористы каждого салона видят заказы только своей точки. PIN-коды шифруются
          (SHA-256) и синхронизируются через облако.
        </p>
      </div>

      {savedNotice && (
        <div className="p-3.5 rounded-2xl bg-[#9B1115]/10 border border-[#9B1115]/25 text-xs font-bold text-[#7A0C10] flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0 text-[#9B1115]" />
          <span>{savedNotice}</span>
        </div>
      )}

      <div className="divide-y divide-[#1C1415]/8">
        {rows.map((row) => {
          const isCustom = Boolean(customHashes[row.key]);
          const isBusy = busyKey === row.key;
          return (
            <div
              key={row.key}
              className="py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3"
            >
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span
                    className={`px-2.5 py-0.5 rounded-lg text-[11px] font-extrabold ${
                      row.isManager
                        ? 'bg-[#1C1415] text-[#F2C98A]'
                        : 'bg-[#9B1115]/10 text-[#9B1115]'
                    }`}
                  >
                    {row.code}
                  </span>
                  <span className="text-sm font-extrabold text-[#1C1415]">
                    {row.title}
                  </span>
                </div>
                <p className="text-xs text-[#1C1415]/55 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#9B1115]" />
                  {isCustom ? (
                    <span className="text-[#9B1115] font-bold">
                      Установлен индивидуальный PIN (облако)
                    </span>
                  ) : (
                    <span>
                      Базовый PIN: <b className="font-mono text-[#1C1415]">{row.defaultPin}</b>
                    </span>
                  )}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={draftPins[row.key] || ''}
                  onChange={(e) => {
                    const clean = e.target.value.replace(/\D/g, '').slice(0, 6);
                    setDraftPins((prev) => ({ ...prev, [row.key]: clean }));
                  }}
                  placeholder="Новый PIN (4-6 цифр)"
                  className="w-44 px-3.5 py-2 rounded-xl bg-[#FAF7F5] border border-[#1C1415]/12 text-xs font-bold font-mono focus:outline-none focus:border-[#9B1115] focus:bg-white"
                />
                <button
                  type="button"
                  disabled={isBusy || !(draftPins[row.key] || '').trim()}
                  onClick={() => handleSavePin(row.key, row.title)}
                  className="px-3.5 py-2 rounded-xl bg-[#9B1115] hover:bg-[#7A0C10] text-white text-xs font-extrabold transition-colors cursor-pointer disabled:opacity-40"
                >
                  Сохранить
                </button>
                {isCustom && (
                  <button
                    type="button"
                    disabled={isBusy}
                    title="Сбросить на базовый PIN"
                    onClick={() => handleReset(row.key, row.title)}
                    className="p-2 rounded-xl bg-[#FAF7F5] hover:bg-red-50 text-[#1C1415]/60 hover:text-red-600 border border-[#1C1415]/10 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
